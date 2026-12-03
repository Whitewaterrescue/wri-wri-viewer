System.register(["jimu-core/emotion","jimu-core","widgets/shared-code/map-view","esri/identity/IdentityManager","esri/layers/GraphicsLayer","esri/widgets/Sketch/SketchViewModel","esri/Graphic","esri/geometry/Extent","esri/geometry/support/jsonUtils","esri/symbols/support/jsonUtils","esri/layers/FeatureLayer","esri/geometry/Point","esri/geometry/support/webMercatorUtils"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_widgets_shared_code_map_view__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_identity_IdentityManager__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_widgets_Sketch_SketchViewModel__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_Graphic__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_geometry_Extent__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_geometry_support_jsonUtils__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_symbols_support_jsonUtils__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_layers_FeatureLayer__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_geometry_support_webMercatorUtils__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_widgets_shared_code_map_view__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_identity_IdentityManager__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_widgets_Sketch_SketchViewModel__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_Graphic__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_geometry_Extent__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_geometry_support_jsonUtils__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_symbols_support_jsonUtils__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_layers_FeatureLayer__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_geometry_support_webMercatorUtils__, "__esModule", { value: true });
	return {
		setters: [
			function(module) {
				__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_jimu_core__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_core__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_widgets_shared_code_map_view__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_widgets_shared_code_map_view__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_identity_IdentityManager__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_identity_IdentityManager__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_widgets_Sketch_SketchViewModel__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_widgets_Sketch_SketchViewModel__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_Graphic__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_Graphic__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_geometry_Extent__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_geometry_Extent__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_geometry_support_jsonUtils__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_geometry_support_jsonUtils__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_symbols_support_jsonUtils__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_symbols_support_jsonUtils__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_layers_FeatureLayer__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_layers_FeatureLayer__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_geometry_support_webMercatorUtils__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_geometry_support_webMercatorUtils__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./your-extensions/widgets/presentation-mode/src/runtime/persistence.ts"
/*!******************************************************************************!*\
  !*** ./your-extensions/widgets/presentation-mode/src/runtime/persistence.ts ***!
  \******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   APP_BUILD: () => (/* binding */ APP_BUILD),
/* harmony export */   attachScreenshot: () => (/* binding */ attachScreenshot),
/* harmony export */   deletePresentation: () => (/* binding */ deletePresentation),
/* harmony export */   listPresentations: () => (/* binding */ listPresentations),
/* harmony export */   loadSketchJson: () => (/* binding */ loadSketchJson),
/* harmony export */   retryAttachment: () => (/* binding */ retryAttachment),
/* harmony export */   savePresentation: () => (/* binding */ savePresentation)
/* harmony export */ });
/* harmony import */ var esri_layers_FeatureLayer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! esri/layers/FeatureLayer */ "esri/layers/FeatureLayer");
/* harmony import */ var esri_geometry_Point__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! esri/geometry/Point */ "esri/geometry/Point");
/* harmony import */ var esri_identity_IdentityManager__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! esri/identity/IdentityManager */ "esri/identity/IdentityManager");
/* harmony import */ var esri_geometry_support_webMercatorUtils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! esri/geometry/support/webMercatorUtils */ "esri/geometry/support/webMercatorUtils");
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
/**
 * WRI_Presentations persistence: row insert via FeatureLayer.applyEdits, JPEG
 * attachment via REST addAttachment (the JS API FeatureLayer has no
 * attachment-add), list/load/delete for the saved-briefings archive.
 *
 * The attachment POST is wrapped in a 60s timeout — a stalled upload on weak
 * connectivity must fail loudly, never hang the save (2026-07-23 Libby lesson
 * from the asset-readiness DOT forms).
 */




const APP_BUILD = '1.1.0';
// Field lengths from create_presentation_layer.py — trim before insert; AGOL
// enforces length on write and a 400 here would lose the briefing markup.
const FIELD_LEN = {
    title: 255, author: 120, client_name: 50, project_name: 100,
    webmap_id: 64, map_key: 32, extent_json: 2000, sketch_json: 200000, app_build: 32,
};
function trimmed(attrs) {
    const out = {};
    for (const k of Object.keys(attrs)) {
        const v = attrs[k];
        // sketch_json must never be sliced: a truncated payload still writes, but
        // JSON.parse fails on load, i.e. a silently corrupt briefing. It is
        // pre-flight checked against SKETCH_JSON_MAX in sketch.ts instead.
        if (k === 'sketch_json') {
            out[k] = v;
            continue;
        }
        out[k] = (typeof v === 'string' && FIELD_LEN[k]) ? v.slice(0, FIELD_LEN[k]) : v;
    }
    return out;
}
/** Promise.race with a timeout that CLEARS its timer. Use `withAbort` for
 *  fetches: racing alone leaves the request in flight, so a timed-out upload
 *  the user then retries could land twice. */
function withTimeout(p, ms, label) {
    let t;
    const timer = new Promise((_, rej) => {
        t = setTimeout(() => rej(new Error(`${label} timed out after ${ms / 1000}s`)), ms);
    });
    return Promise.race([p, timer]).finally(() => clearTimeout(t));
}
/** fetch with a real abort on timeout. */
function withAbort(url, init, ms, label) {
    return __awaiter(this, void 0, void 0, function* () {
        const ac = new AbortController();
        const t = setTimeout(() => ac.abort(), ms);
        try {
            const r = yield fetch(url, Object.assign(Object.assign({}, init), { signal: ac.signal }));
            return yield r.json();
        }
        catch (e) {
            if ((e === null || e === void 0 ? void 0 : e.name) === 'AbortError')
                throw new Error(`${label} timed out after ${ms / 1000}s`);
            throw e;
        }
        finally {
            clearTimeout(t);
        }
    });
}
/** Upload the JPEG to a row. Returns a result instead of throwing so the
 *  caller can report "saved, image failed" without losing the briefing. */
function attachScreenshot(serviceUrl, portalUrl, objectId, dataUrl) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            if (!(objectId > 0))
                throw new Error('bad objectId ' + objectId);
            const blob = yield withTimeout(fetch(dataUrl).then((r) => r.blob()), 15000, 'screenshot encode');
            const token = yield getToken(portalUrl);
            const fd = new FormData();
            fd.append('attachment', new File([blob], 'capture.jpg', { type: 'image/jpeg' }));
            fd.append('f', 'json');
            fd.append('token', token);
            const up = yield withAbort(`${serviceUrl}/${objectId}/addAttachment`, { method: 'POST', body: fd }, 60000, 'image upload');
            if (!(up.addAttachmentResult || {}).success) {
                throw new Error((up.error && up.error.message) || 'addAttachment rejected');
            }
            return { ok: true };
        }
        catch (e) {
            return { ok: false, error: String(e.message || e) };
        }
    });
}
function getToken(portalUrl) {
    return __awaiter(this, void 0, void 0, function* () {
        const cred = yield esri_identity_IdentityManager__WEBPACK_IMPORTED_MODULE_2__["default"].getCredential(portalUrl + '/sharing');
        return cred.token;
    });
}
/** Row first, then attachment — a timed-out image still leaves a valid save. */
function savePresentation(input) {
    return __awaiter(this, void 0, void 0, function* () {
        let geom = input.center;
        try {
            if (geom.spatialReference && geom.spatialReference.isWebMercator) {
                geom = esri_geometry_support_webMercatorUtils__WEBPACK_IMPORTED_MODULE_3__.webMercatorToGeographic(geom);
            }
        }
        catch (e) { /* save with original SR — server projects */ }
        const point = new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_1__["default"]({ x: geom.x, y: geom.y, spatialReference: { wkid: 4326 } });
        const fl = new esri_layers_FeatureLayer__WEBPACK_IMPORTED_MODULE_0__["default"]({ url: input.serviceUrl });
        const attrs = trimmed({
            title: input.title, author: input.author,
            client_name: input.clientName, project_name: input.projectName,
            webmap_id: input.webmapId, map_key: input.mapKey,
            extent_json: input.extentJson, sketch_json: input.sketchJson,
            app_build: APP_BUILD,
        });
        const edits = yield fl.applyEdits({ addFeatures: [{ geometry: point, attributes: attrs }] });
        const res = (edits.addFeatureResults || [])[0];
        // Some server versions report failure as success:false with NO error object
        // and objectId:-1. Testing res.error alone let that through, and the -1 then
        // went on to a bogus addAttachment POST while the user was told "Saved".
        if (!res || res.error || res.success === false || !(res.objectId > 0)) {
            throw new Error('Save failed: ' + (res && res.error ? res.error.message : 'server rejected the row'));
        }
        const objectId = res.objectId;
        // No image supplied: the row is the save. The caller captures and attaches
        // afterwards, so a capture failure can never cost the briefing.
        if (!input.screenshotDataUrl)
            return { objectId, attachmentOk: false, attachmentError: 'deferred' };
        const att = yield attachScreenshot(input.serviceUrl, input.portalUrl, objectId, input.screenshotDataUrl);
        return att.ok
            ? { objectId, attachmentOk: true }
            : { objectId, attachmentOk: false, attachmentError: att.error };
    });
}
/** Retry the image on a row whose attachment failed at save time. */
function retryAttachment(serviceUrl, portalUrl, objectId, dataUrl) {
    return __awaiter(this, void 0, void 0, function* () {
        return attachScreenshot(serviceUrl, portalUrl, objectId, dataUrl);
    });
}
function listPresentations(serviceUrl_1, portalUrl_1, clientName_1) {
    return __awaiter(this, arguments, void 0, function* (serviceUrl, portalUrl, clientName, max = 50) {
        const fl = new esri_layers_FeatureLayer__WEBPACK_IMPORTED_MODULE_0__["default"]({ url: serviceUrl });
        const q = fl.createQuery();
        q.where = `client_name = '${clientName.replace(/'/g, "''")}'`;
        // sketch_json is deliberately NOT requested: it can be 200 KB per row and
        // 50 rows would hold ~10 MB of strings in state just to draw a title list.
        // loadSketchJson() fetches the one row the user actually opens.
        q.outFields = ['OBJECTID', 'title', 'author', 'project_name', 'webmap_id', 'map_key', 'extent_json', 'created_date'];
        q.orderByFields = ['created_date DESC'];
        q.returnGeometry = false;
        q.num = max;
        const fs = yield fl.queryFeatures(q);
        const rows = fs.features.map((f) => ({
            objectId: f.attributes.OBJECTID,
            title: f.attributes.title || '(untitled)',
            author: f.attributes.author || '',
            projectName: f.attributes.project_name || '',
            webmapId: f.attributes.webmap_id || '',
            mapKey: f.attributes.map_key || '',
            extentJson: f.attributes.extent_json || '',
            sketchJson: '', // fetched on demand — see loadSketchJson
            createdDate: f.attributes.created_date || null,
        }));
        // One queryAttachments call for thumbnails (not N fetches). Best-effort.
        if (rows.length) {
            try {
                const token = yield getToken(portalUrl);
                const infos = yield fl.queryAttachments({ objectIds: rows.map((r) => r.objectId) });
                for (const r of rows) {
                    const list = infos[r.objectId];
                    if (list && list.length)
                        r.thumbUrl = `${list[0].url}${list[0].url.indexOf('?') > -1 ? '&' : '?'}token=${token}`;
                }
            }
            catch (e) { /* thumbnails are optional */ }
        }
        return rows;
    });
}
/** Fetch the sketch payload for ONE row, at Load time. */
function loadSketchJson(serviceUrl, objectId) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b;
        const fl = new esri_layers_FeatureLayer__WEBPACK_IMPORTED_MODULE_0__["default"]({ url: serviceUrl });
        const q = fl.createQuery();
        q.where = `OBJECTID = ${objectId}`;
        q.outFields = ['sketch_json'];
        q.returnGeometry = false;
        const fs = yield fl.queryFeatures(q);
        return ((_b = (_a = fs.features[0]) === null || _a === void 0 ? void 0 : _a.attributes) === null || _b === void 0 ? void 0 : _b.sketch_json) || '';
    });
}
function deletePresentation(serviceUrl, objectId) {
    return __awaiter(this, void 0, void 0, function* () {
        const fl = new esri_layers_FeatureLayer__WEBPACK_IMPORTED_MODULE_0__["default"]({ url: serviceUrl });
        const edits = yield fl.applyEdits({ deleteFeatures: [{ objectId }] });
        const res = (edits.deleteFeatureResults || [])[0];
        if (!res || res.error || res.success === false) {
            throw new Error('Delete failed: ' + (res && res.error ? res.error.message : 'server rejected the delete'));
        }
    });
}


/***/ },

/***/ "./your-extensions/widgets/presentation-mode/src/runtime/sketch.ts"
/*!*************************************************************************!*\
  !*** ./your-extensions/widgets/presentation-mode/src/runtime/sketch.ts ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SKETCH_JSON_MAX: () => (/* binding */ SKETCH_JSON_MAX),
/* harmony export */   addLabelGraphic: () => (/* binding */ addLabelGraphic),
/* harmony export */   applySymbols: () => (/* binding */ applySymbols),
/* harmony export */   clearSketch: () => (/* binding */ clearSketch),
/* harmony export */   createSketch: () => (/* binding */ createSketch),
/* harmony export */   getSketchState: () => (/* binding */ getSketchState),
/* harmony export */   hexToRgb: () => (/* binding */ hexToRgb),
/* harmony export */   makeTextSymbol: () => (/* binding */ makeTextSymbol),
/* harmony export */   pushUndo: () => (/* binding */ pushUndo),
/* harmony export */   restoreSketch: () => (/* binding */ restoreSketch),
/* harmony export */   serializeSketch: () => (/* binding */ serializeSketch),
/* harmony export */   setPopupsEnabled: () => (/* binding */ setPopupsEnabled),
/* harmony export */   snapshot: () => (/* binding */ snapshot),
/* harmony export */   undoSketch: () => (/* binding */ undoSketch)
/* harmony export */ });
/* harmony import */ var esri_layers_GraphicsLayer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! esri/layers/GraphicsLayer */ "esri/layers/GraphicsLayer");
/* harmony import */ var esri_widgets_Sketch_SketchViewModel__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! esri/widgets/Sketch/SketchViewModel */ "esri/widgets/Sketch/SketchViewModel");
/* harmony import */ var esri_Graphic__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! esri/Graphic */ "esri/Graphic");
/* harmony import */ var esri_geometry_Extent__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! esri/geometry/Extent */ "esri/geometry/Extent");
/* harmony import */ var esri_geometry_support_jsonUtils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! esri/geometry/support/jsonUtils */ "esri/geometry/support/jsonUtils");
/* harmony import */ var esri_symbols_support_jsonUtils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! esri/symbols/support/jsonUtils */ "esri/symbols/support/jsonUtils");
/**
 * Presentation Mode sketch engine — port of the ICS 201 Live Map tools
 * (ops-dashboard/V2LiveMap.html) into a non-React module.
 *
 * Graphics live on a client-side GraphicsLayer that is NEVER written to the
 * webmap's layers. State is kept in a module-scope registry keyed by the
 * JimuMapView id so drawings survive the widget's panel being closed and
 * reopened. NOTE: ExB does NOT unmount a widget on panel close - the Widget
 * Controller uses keepMount:true - so the SketchViewModel is armed and
 * disarmed from props.state in widget.tsx, not from React mount/unmount.
 */






/** Snapshot a graphic so an in-place change can be undone. */
function snapshot(g) {
    return {
        geometry: g.geometry ? g.geometry.clone() : null,
        symbol: g.symbol ? g.symbol.clone() : null,
        attributes: Object.assign({}, (g.attributes || {})),
    };
}
const registry = new Map();
/** The registry is module scope: it outlives unmount, panel close and page
 *  navigation, so an uncapped stack retains every Graphic ever drawn for the
 *  life of the tab. Deep enough for any real briefing, bounded for the rest. */
const UNDO_MAX = 60;
function pushUndo(state, entry) {
    state.undoStack.push(entry);
    if (state.undoStack.length > UNDO_MAX)
        state.undoStack.splice(0, state.undoStack.length - UNDO_MAX);
}
/** Get (or create) the persistent sketch state for a map view. Re-adds the
 *  layer to the current map if the map object changed since last mount. */
function getSketchState(key, view) {
    let st = registry.get(key);
    if (!st) {
        st = { layer: new esri_layers_GraphicsLayer__WEBPACK_IMPORTED_MODULE_0__["default"]({ listMode: 'hide', title: 'Presentation Sketch' }), undoStack: [] };
        registry.set(key, st);
    }
    const map = view.map;
    if (map && !map.layers.includes(st.layer))
        map.add(st.layer);
    return st;
}
const hexToRgb = (hex) => {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex);
    if (!m)
        return [236, 35, 41];
    const n = parseInt(m[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
function applySymbols(svm, colorHex, width) {
    const rgb = hexToRgb(colorHex);
    svm.polylineSymbol = { type: 'simple-line', color: rgb.concat([1]), width };
    svm.polygonSymbol = {
        type: 'simple-fill', color: rgb.concat([0.18]),
        outline: { color: rgb.concat([1]), width },
    };
}
function makeTextSymbol(text, colorHex, size) {
    return {
        type: 'text', text, color: hexToRgb(colorHex).concat([1]),
        haloColor: [255, 255, 255, 0.95], haloSize: 1.5,
        font: { size, weight: 'bold', family: 'sans-serif' },
        verticalAlignment: 'middle', horizontalAlignment: 'center',
    };
}
/** Create the per-mount SketchViewModel wired to the persistent layer. */
function createSketch(opts) {
    const svm = new esri_widgets_Sketch_SketchViewModel__WEBPACK_IMPORTED_MODULE_1__["default"]({
        view: opts.view,
        layer: opts.state.layer,
        defaultUpdateOptions: { tool: 'reshape', toggleToolOnClick: true },
    });
    applySymbols(svm, opts.getColor(), opts.getWidth());
    svm.on('create', (evt) => {
        // Finish button: double-tap-to-complete is fiddly on phones/touch TVs —
        // show an explicit commit button while a line/polygon is in progress
        if (evt.state === 'start' || evt.state === 'active')
            opts.onDrawingChange(true);
        if (evt.state === 'cancel')
            opts.onDrawingChange(false);
        if (evt.state === 'complete') {
            opts.onDrawingChange(false);
            if (evt.graphic) {
                evt.graphic.attributes = { wri_kind: evt.graphic.geometry.type === 'polygon' ? 'polygon' : 'polyline' };
                pushUndo(opts.state, { action: 'add', graphics: [evt.graphic] });
            }
            // Re-arm the same tool so repeated drawing doesn't need a re-tap
            const t = opts.getTool();
            applySymbols(svm, opts.getColor(), opts.getWidth());
            if (t === 'line')
                svm.create('polyline');
            if (t === 'polygon')
                svm.create('polygon');
        }
    });
    svm.on('delete', (evt) => {
        pushUndo(opts.state, { action: 'delete', graphics: evt.graphics.slice() });
    });
    // Reshape / move via the Select tool. Snapshot on start, commit one 'edit'
    // entry on complete. Without this, Undo after a reshape did nothing - or
    // worse, removed an unrelated older graphic.
    let pending = null;
    svm.on('update', (evt) => {
        const gs = evt.graphics || [];
        if (evt.state === 'start') {
            pending = gs.map(snapshot);
            return;
        }
        if (evt.state === 'complete' && pending) {
            const moved = gs.length === pending.length;
            if (moved)
                pushUndo(opts.state, { action: 'edit', graphics: gs.slice(), before: pending });
            pending = null;
        }
        if (evt.state === 'cancel')
            pending = null;
    });
    return svm;
}
function addLabelGraphic(state, mapPoint, text, colorHex, size) {
    const g = new esri_Graphic__WEBPACK_IMPORTED_MODULE_2__["default"]({
        geometry: mapPoint,
        symbol: makeTextSymbol(text, colorHex, size),
        attributes: { wri_kind: 'label', wri_text: text },
    });
    state.layer.add(g);
    pushUndo(state, { action: 'add', graphics: [g] });
    return g;
}
function undoSketch(state) {
    const entry = state.undoStack.pop();
    if (!entry)
        return;
    if (entry.action === 'add') {
        state.layer.removeMany(entry.graphics);
        return;
    }
    if (entry.action === 'delete') {
        state.layer.addMany(entry.graphics);
        return;
    }
    // 'edit' - restore each graphic's captured previous state in place
    entry.graphics.forEach((g, i) => {
        var _a;
        const b = (_a = entry.before) === null || _a === void 0 ? void 0 : _a[i];
        if (!b)
            return;
        if (b.geometry)
            g.geometry = b.geometry;
        if (b.symbol)
            g.symbol = b.symbol;
        g.attributes = b.attributes;
    });
}
function clearSketch(state) {
    if (!state.layer.graphics.length)
        return;
    pushUndo(state, { action: 'delete', graphics: state.layer.graphics.toArray() });
    state.layer.removeAll();
}
const SKETCH_JSON_MAX = 200000; // matches WRI_Presentations.sketch_json length
/** Serialize the sketch for the sketch_json field. Returns null (caller warns)
 *  when the result would not fit the field. */
function serializeSketch(view, state, webmapId, mapKey) {
    const graphics = [];
    state.layer.graphics.forEach((g) => {
        if (!g.geometry)
            return;
        const kind = (g.attributes && g.attributes.wri_kind) ||
            (g.geometry.type === 'polygon' ? 'polygon' : g.geometry.type === 'polyline' ? 'polyline' : 'label');
        const item = { kind, geometry: g.geometry.toJSON(), symbol: g.symbol ? g.symbol.toJSON() : null };
        if (kind === 'label')
            item.text = (g.attributes && g.attributes.wri_text) || '';
        graphics.push(item);
    });
    const out = {
        v: 1, webmapId, mapKey,
        extent: view.extent ? view.extent.toJSON() : null,
        graphics,
    };
    const s = JSON.stringify(out);
    return s.length > SKETCH_JSON_MAX ? null : s;
}
/** Replay a saved sketch onto the layer and restore the camera. */
function restoreSketch(view, state, parsed) {
    const added = [];
    (parsed.graphics || []).forEach((item) => {
        const geom = esri_geometry_support_jsonUtils__WEBPACK_IMPORTED_MODULE_4__.fromJSON(item.geometry);
        const sym = item.symbol ? esri_symbols_support_jsonUtils__WEBPACK_IMPORTED_MODULE_5__.fromJSON(item.symbol) : null;
        if (!geom)
            return;
        const g = new esri_Graphic__WEBPACK_IMPORTED_MODULE_2__["default"]({
            geometry: geom, symbol: sym,
            attributes: { wri_kind: item.kind, wri_text: item.text || '' },
        });
        state.layer.add(g);
        added.push(g);
    });
    if (parsed.extent)
        view.goTo(esri_geometry_Extent__WEBPACK_IMPORTED_MODULE_3__["default"].fromJSON(parsed.extent)).catch(() => { });
    // one entry for the whole load, so Undo backs out the restore in one step
    if (added.length)
        pushUndo(state, { action: 'add', graphics: added.slice() });
    return added;
}
/** Feature popups are useful while panning but fight with sketch clicks.
 *  popupEnabled is the 4.x API; guard for future SDK moves. */
function setPopupsEnabled(view, on) {
    try {
        if ('popupEnabled' in view)
            view.popupEnabled = on;
        else if (view.popup)
            view.popup.autoOpenEnabled = on;
    }
    catch (e) { /* non-fatal */ }
}


/***/ },

/***/ "esri/Graphic"
/*!*******************************!*\
  !*** external "esri/Graphic" ***!
  \*******************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_Graphic__;

/***/ },

/***/ "esri/geometry/Extent"
/*!***************************************!*\
  !*** external "esri/geometry/Extent" ***!
  \***************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_geometry_Extent__;

/***/ },

/***/ "esri/geometry/Point"
/*!**************************************!*\
  !*** external "esri/geometry/Point" ***!
  \**************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__;

/***/ },

/***/ "esri/geometry/support/jsonUtils"
/*!**************************************************!*\
  !*** external "esri/geometry/support/jsonUtils" ***!
  \**************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_geometry_support_jsonUtils__;

/***/ },

/***/ "esri/geometry/support/webMercatorUtils"
/*!*********************************************************!*\
  !*** external "esri/geometry/support/webMercatorUtils" ***!
  \*********************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_geometry_support_webMercatorUtils__;

/***/ },

/***/ "esri/identity/IdentityManager"
/*!************************************************!*\
  !*** external "esri/identity/IdentityManager" ***!
  \************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_identity_IdentityManager__;

/***/ },

/***/ "esri/layers/FeatureLayer"
/*!*******************************************!*\
  !*** external "esri/layers/FeatureLayer" ***!
  \*******************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_layers_FeatureLayer__;

/***/ },

/***/ "esri/layers/GraphicsLayer"
/*!********************************************!*\
  !*** external "esri/layers/GraphicsLayer" ***!
  \********************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__;

/***/ },

/***/ "esri/symbols/support/jsonUtils"
/*!*************************************************!*\
  !*** external "esri/symbols/support/jsonUtils" ***!
  \*************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_symbols_support_jsonUtils__;

/***/ },

/***/ "esri/widgets/Sketch/SketchViewModel"
/*!******************************************************!*\
  !*** external "esri/widgets/Sketch/SketchViewModel" ***!
  \******************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_widgets_Sketch_SketchViewModel__;

/***/ },

/***/ "jimu-core"
/*!****************************!*\
  !*** external "jimu-core" ***!
  \****************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_core__;

/***/ },

/***/ "@emotion/react/jsx-runtime"
/*!************************************!*\
  !*** external "jimu-core/emotion" ***!
  \************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__;

/***/ },

/***/ "widgets/shared-code/map-view"
/*!***********************************************!*\
  !*** external "widgets/shared-code/map-view" ***!
  \***********************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_widgets_shared_code_map_view__;

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		__webpack_require__.p = "";
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other entry modules.
(() => {
/*!******************************************!*\
  !*** ./jimu-core/lib/set-public-path.ts ***!
  \******************************************/
/**
 * Webpack will replace __webpack_public_path__ with __webpack_require__.p to set the public path dynamically.
 * The reason why we can't set the publicPath in webpack config is: we change the publicPath when download.
 * */
__webpack_require__.p = window.jimuConfig.baseUrl;

})();

// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!**************************************************************************!*\
  !*** ./your-extensions/widgets/presentation-mode/src/runtime/widget.tsx ***!
  \**************************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "@emotion/react/jsx-runtime");
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var widgets_shared_code_map_view__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! widgets/shared-code/map-view */ "widgets/shared-code/map-view");
/* harmony import */ var esri_identity_IdentityManager__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! esri/identity/IdentityManager */ "esri/identity/IdentityManager");
/* harmony import */ var _sketch__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./sketch */ "./your-extensions/widgets/presentation-mode/src/runtime/sketch.ts");
/* harmony import */ var _persistence__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./persistence */ "./your-extensions/widgets/presentation-mode/src/runtime/persistence.ts");
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};

/**
 * Presentation Mode widget — runtime.
 *
 * Live-briefing markup on the viewer map (touch-first: TV / phone):
 * lines, polygons, text labels via SketchViewModel on a client-side
 * GraphicsLayer (never written to the webmap), one-tap save for posterity —
 * full-view screenshot attachment + re-editable sketch JSON to the
 * WRI_Presentations layer. No capture frame, no dim overlay: the map stays
 * unobstructed while talking. Drawing tools ported from the ICS 201 Live Map
 * (ops-dashboard/V2LiveMap.html).
 */





const { useState, useRef, useEffect, useCallback } = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React;
// WRI brand: Rapids Gray surfaces, Mayday Crimson accent (no blue)
const C = {
    surface: '#3A3C3C', surfaceAlt: '#2e3030', accent: '#EC2329',
    text: '#f2f3f3', dim: '#c9cccc', border: '#5a5e5e',
};
const SWATCHES = ['#EC2329', '#F5C518', '#22c55e', '#f59e0b', '#111111', '#ffffff'];
const btnBase = {
    minHeight: 48, minWidth: 48, padding: '0 12px', fontSize: 14, fontWeight: 600,
    border: `1px solid ${C.border}`, borderRadius: 8, background: C.surfaceAlt,
    color: C.text, cursor: 'pointer', touchAction: 'manipulation',
};
const toolBtn = (active) => (Object.assign(Object.assign({}, btnBase), { flex: 1, outline: active ? `3px solid ${C.accent}` : 'none', outlineOffset: -2, background: active ? '#4a4415' : C.surfaceAlt }));
const inputStyle = {
    minHeight: 44, fontSize: 14, padding: '0 10px', borderRadius: 6,
    border: `1px solid ${C.border}`, background: '#242626', color: C.text, width: '100%',
};
function withDeadline(p, ms, label) {
    let t;
    const timer = new Promise((_, rej) => {
        t = setTimeout(() => rej(new Error(`${label} timed out after ${ms / 1000}s`)), ms);
    });
    return Promise.race([p, timer]).finally(() => clearTimeout(t));
}
const Widget = (props) => {
    var _a, _b, _c, _d, _e;
    const cfg = props.config;
    // shared map binding — warns when useMapWidgetIds names a map that is not on this page
    const { jmv, binding: mapBinding, warning: mapWarning } = (0,widgets_shared_code_map_view__WEBPACK_IMPORTED_MODULE_2__.useMapView)(props);
    const [tool, setToolState] = useState('pan');
    const [color, setColor] = useState('#EC2329');
    const [width, setWidth] = useState(3);
    const [textSize, setTextSize] = useState(14);
    const [drawing, setDrawing] = useState(false);
    const [status, setStatus] = useState({ msg: '', type: 'info' });
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [project, setProject] = useState('');
    const [saving, setSaving] = useState(false);
    const [failedShot, setFailedShot] = useState(null);
    const [rows, setRows] = useState(null);
    const [listOpen, setListOpen] = useState(false);
    const [listLoading, setListLoading] = useState(false);
    const [confirm, setConfirm] = useState(null);
    // The graphics and the undo stack live in a module-scope registry, not in
    // React state, so nothing re-renders when they change. Bump this whenever
    // they do, so Undo/Delete/Clear can be honestly enabled or disabled.
    const [revision, setRevision] = useState(0);
    // Event handlers (SVM callbacks, DOM label box) must see CURRENT values —
    // React state snapshots go stale inside them.
    const toolRef = useRef('pan');
    const colorRef = useRef(color);
    const widthRef = useRef(width);
    const textSizeRef = useRef(textSize);
    colorRef.current = color;
    widthRef.current = width;
    textSizeRef.current = textSize;
    const titleRef = useRef(title);
    titleRef.current = title;
    const svmRef = useRef(null);
    const stateRef = useRef(null);
    const viewRef = useRef(null);
    const clickHandleRef = useRef(null);
    const finishBtnRef = useRef(null);
    const labelBoxRef = useRef(null);
    const labelStateRef = useRef(null);
    const statusRef = useRef('');
    const say = (msg, type = 'info') => {
        statusRef.current = msg;
        setStatus({ msg, type });
    };
    const webmapId = () => {
        var _a, _b, _c;
        try {
            return ((_c = (_b = (_a = viewRef.current) === null || _a === void 0 ? void 0 : _a.map) === null || _b === void 0 ? void 0 : _b.portalItem) === null || _c === void 0 ? void 0 : _c.id) || '';
        }
        catch (e) {
            return '';
        }
    };
    // ---- on-map floaters (plain DOM: the finish button lives in view.ui,
    // the label box is absolutely positioned inside the view container) ----
    const hideLabelBox = useCallback(() => {
        if (labelBoxRef.current)
            labelBoxRef.current.style.display = 'none';
        labelStateRef.current = null;
    }, []);
    const commitLabel = useCallback(() => {
        var _a;
        const ls = labelStateRef.current;
        const input = (_a = labelBoxRef.current) === null || _a === void 0 ? void 0 : _a.querySelector('input');
        const text = ((input === null || input === void 0 ? void 0 : input.value) || '').trim();
        if (!ls || !text) {
            hideLabelBox();
            return;
        }
        if (ls.target) {
            // record the pre-edit state, or re-wording a label is not undoable
            if (stateRef.current) {
                (0,_sketch__WEBPACK_IMPORTED_MODULE_4__.pushUndo)(stateRef.current, {
                    action: 'edit', graphics: [ls.target], before: [(0,_sketch__WEBPACK_IMPORTED_MODULE_4__.snapshot)(ls.target)],
                });
            }
            ls.target.symbol = (0,_sketch__WEBPACK_IMPORTED_MODULE_4__.makeTextSymbol)(text, colorRef.current, textSizeRef.current);
            ls.target.attributes = { wri_kind: 'label', wri_text: text };
        }
        else {
            const pt = ls.mapPoint;
            if (pt)
                (0,_sketch__WEBPACK_IMPORTED_MODULE_4__.addLabelGraphic)(stateRef.current, pt, text, colorRef.current, textSizeRef.current);
        }
        hideLabelBox();
    }, [hideLabelBox]);
    const deleteLabelFromBox = useCallback(() => {
        const ls = labelStateRef.current;
        if ((ls === null || ls === void 0 ? void 0 : ls.target) && stateRef.current) {
            (0,_sketch__WEBPACK_IMPORTED_MODULE_4__.pushUndo)(stateRef.current, { action: 'delete', graphics: [ls.target] });
            stateRef.current.layer.remove(ls.target);
        }
        hideLabelBox();
    }, [hideLabelBox]);
    const showLabelBox = useCallback((x, y, text, target, mapPoint) => {
        const box = labelBoxRef.current;
        const view = viewRef.current;
        if (!box || !view)
            return;
        labelStateRef.current = { x, y, text, target };
        labelStateRef.current.mapPoint = mapPoint || null;
        const input = box.querySelector('input');
        input.value = text || '';
        const delBtn = box.querySelector('[data-role="del"]');
        delBtn.style.display = target ? '' : 'none';
        box.style.display = 'flex';
        const w = view.container.clientWidth;
        const h = view.container.clientHeight;
        box.style.left = Math.min(Math.max(x, 8), Math.max(8, w - 320)) + 'px';
        box.style.top = Math.min(Math.max(y + 10, 8), Math.max(8, h - 70)) + 'px';
        setTimeout(() => input.focus(), 50);
    }, []);
    // ---- map wiring ----
    //
    // The teardown below used to live only in this effect's cleanup, on the
    // assumption that ExB unmounts a widget when its panel closes. It does not:
    // the Widget Controller renders hosted widgets with `keepMount: true`, so
    // closing the panel only hides it and flips props.state to CLOSED. The
    // cleanup never ran, which left a live SketchViewModel — permanently inside
    // an active create() operation, because sketch.ts re-arms the tool after
    // every shape — eating drag and pinch on the map. Desktop kept scroll-wheel
    // zoom so it looked half-alive; on touch, drag and pinch are the only
    // navigation gestures, so the map was completely dead until a reload.
    //
    // So arming/disarming is driven by widget state, and unmount is just one more
    // way to disarm. Everything here works off refs so both paths can call it.
    const armedRef = useRef(false);
    const disarmMap = useCallback(() => {
        var _a, _b;
        if (!armedRef.current)
            return;
        armedRef.current = false;
        const view = viewRef.current;
        const svm = svmRef.current;
        // cancel BEFORE destroy: an in-flight create() keeps its pointer handlers
        try {
            svm === null || svm === void 0 ? void 0 : svm.cancel();
        }
        catch (e) { }
        try {
            svm === null || svm === void 0 ? void 0 : svm.destroy();
        }
        catch (e) { }
        svmRef.current = null;
        if (clickHandleRef.current) {
            try {
                clickHandleRef.current.remove();
            }
            catch (e) { }
            clickHandleRef.current = null;
        }
        if (view)
            (0,_sketch__WEBPACK_IMPORTED_MODULE_4__.setPopupsEnabled)(view, true);
        try {
            (_a = finishBtnRef.current) === null || _a === void 0 ? void 0 : _a.remove();
        }
        catch (e) { }
        try {
            (_b = labelBoxRef.current) === null || _b === void 0 ? void 0 : _b.remove();
        }
        catch (e) { }
        finishBtnRef.current = null;
        labelBoxRef.current = null;
        hideLabelBox();
        // back to Pan, so re-opening never resumes a half-finished draw
        toolRef.current = 'pan';
        setToolState('pan');
        setDrawing(false);
        setRevision((n) => n + 1); // armed state feeds the button affordances
    }, [hideLabelBox]);
    const armMap = useCallback(() => {
        const view = viewRef.current;
        const st = stateRef.current;
        if (!view || !st || armedRef.current)
            return;
        armedRef.current = true;
        const svm = (0,_sketch__WEBPACK_IMPORTED_MODULE_4__.createSketch)({
            view, state: st,
            getTool: () => toolRef.current,
            getColor: () => colorRef.current,
            getWidth: () => widthRef.current,
            onDrawingChange: (d) => {
                setDrawing(d);
                if (!d)
                    setRevision((n) => n + 1); // a shape just landed or was cancelled
                if (finishBtnRef.current)
                    finishBtnRef.current.style.display = d ? '' : 'none';
            },
        });
        svmRef.current = svm;
        // Finish button (explicit commit — double-tap is unreliable on touch).
        // NOT view.ui: ExB stacks its own map-tool layout over the view corners
        // and it intercepts pointer events there (verified on the deployed BNSF
        // viewer). Absolute overlay at bottom-center instead, above everything.
        const fin = document.createElement('button');
        fin.textContent = 'Finish';
        Object.assign(fin.style, {
            display: 'none', position: 'absolute', left: '50%', bottom: '96px',
            transform: 'translateX(-50%)', zIndex: '40',
            minHeight: '52px', minWidth: '110px', padding: '0 20px',
            fontSize: '16px', fontWeight: '700', color: '#fff', background: C.accent,
            border: '2px solid #fff', borderRadius: '10px', cursor: 'pointer',
            touchAction: 'manipulation', boxShadow: '0 2px 8px rgba(0,0,0,.4)',
        });
        fin.onclick = () => { var _a; try {
            (_a = svmRef.current) === null || _a === void 0 ? void 0 : _a.complete();
        }
        catch (e) { } };
        finishBtnRef.current = fin;
        view.container.appendChild(fin);
        // Label input box, positioned at the tap point inside the view container
        const box = document.createElement('div');
        Object.assign(box.style, {
            display: 'none', position: 'absolute', zIndex: '30', gap: '6px',
            alignItems: 'center', background: C.surface, border: `1px solid ${C.border}`,
            borderRadius: '10px', padding: '8px', boxShadow: '0 4px 16px rgba(0,0,0,.5)',
        });
        const mkBtn = (label, role, bg) => {
            const b = document.createElement('button');
            b.textContent = label;
            b.setAttribute('data-role', role);
            Object.assign(b.style, {
                minHeight: '44px', minWidth: '52px', padding: '0 10px', fontSize: '14px',
                fontWeight: '600', color: '#fff', background: bg, border: `1px solid ${C.border}`,
                borderRadius: '8px', cursor: 'pointer', touchAction: 'manipulation',
            });
            return b;
        };
        const input = document.createElement('input');
        input.type = 'text';
        input.placeholder = 'Label text';
        input.maxLength = 80;
        Object.assign(input.style, {
            minHeight: '44px', fontSize: '15px', padding: '0 10px', borderRadius: '8px',
            border: `1px solid ${C.border}`, background: '#242626', color: '#fff', width: '170px',
        });
        input.onkeydown = (e) => { if (e.key === 'Enter') {
            e.preventDefault();
            commitLabel();
        } };
        const ok = mkBtn('OK', 'ok', C.accent);
        ok.onclick = commitLabel;
        const del = mkBtn('Delete', 'del', '#6a2020');
        del.onclick = deleteLabelFromBox;
        const cancel = mkBtn('Cancel', 'cancel', C.surfaceAlt);
        cancel.onclick = hideLabelBox;
        box.append(input, ok, del, cancel);
        labelBoxRef.current = box;
        view.container.appendChild(box);
        setRevision((n) => n + 1); // armed state feeds the button affordances
    }, [commitLabel, deleteLabelFromBox, hideLabelBox]);
    // Own the persistent sketch layer + prefill. Arming is handled by the
    // widget-state effect below, which also runs on first mount.
    useEffect(() => {
        if (!(jmv === null || jmv === void 0 ? void 0 : jmv.view))
            return;
        const view = jmv.view;
        viewRef.current = view;
        stateRef.current = (0,_sketch__WEBPACK_IMPORTED_MODULE_4__.getSketchState)(jmv.id, view);
        // Prefill author (signed-in username) and project (latest save for client)
        esri_identity_IdentityManager__WEBPACK_IMPORTED_MODULE_3__["default"].getCredential(cfg.portalUrl + '/sharing').then((cred) => {
            setAuthor((prev) => prev || cred.userId || '');
        }).catch(() => { });
        if (cfg.serviceUrl && cfg.clientName) {
            (0,_persistence__WEBPACK_IMPORTED_MODULE_5__.listPresentations)(cfg.serviceUrl, cfg.portalUrl, cfg.clientName, 1)
                .then((r) => { if (r.length)
                setProject((prev) => prev || r[0].projectName); })
                .catch(() => { });
        }
        return () => {
            // The GraphicsLayer + undo stack stay in the module registry so grazing
            // the panel-close button never loses the briefing markup.
            disarmMap();
            stateRef.current = null;
            viewRef.current = null;
        };
    }, [jmv]); // eslint-disable-line react-hooks/exhaustive-deps
    // Panel open/close. props.state is delivered only for widgets inside a
    // Widget Controller (jimu-core types/state.d.ts) — which is every placement
    // of this widget. Undefined means "not in a controller", so treat it as open.
    useEffect(() => {
        if (!(jmv === null || jmv === void 0 ? void 0 : jmv.view))
            return;
        const st = props.state;
        const closed = st === jimu_core__WEBPACK_IMPORTED_MODULE_1__.WidgetState.Closed || st === jimu_core__WEBPACK_IMPORTED_MODULE_1__.WidgetState.Hidden;
        if (closed)
            disarmMap();
        else
            armMap();
    }, [props.state, jmv, armMap, disarmMap]);
    // ---- tools ----
    const onLabelClick = useCallback((evt) => {
        evt.stopPropagation();
        showLabelBox(evt.x, evt.y, '', null, evt.mapPoint);
    }, [showLabelBox]);
    const onSelectClick = useCallback((evt) => {
        evt.stopPropagation();
        const view = viewRef.current;
        const st = stateRef.current;
        if (!view || !st)
            return;
        view.hitTest(evt, { include: st.layer }).then((res) => {
            const hit = (res.results || []).filter((r) => r.graphic && r.graphic.layer === st.layer)[0];
            if (!hit) {
                try {
                    svmRef.current.cancel();
                }
                catch (e) { }
                hideLabelBox();
                return;
            }
            const g = hit.graphic;
            if (g.attributes && g.attributes.wri_kind === 'label') {
                const cur = g.symbol && g.symbol.font && g.symbol.font.size;
                if (cur)
                    setTextSize(Number(cur));
                showLabelBox(evt.x, evt.y, g.attributes.wri_text || '', g);
            }
            else {
                svmRef.current.update([g]);
            }
        });
    }, [showLabelBox, hideLabelBox]);
    const setTool = (t) => {
        const view = viewRef.current;
        const svm = svmRef.current;
        if (!view || !svm)
            return;
        toolRef.current = t;
        setToolState(t);
        hideLabelBox();
        if (clickHandleRef.current) {
            clickHandleRef.current.remove();
            clickHandleRef.current = null;
        }
        try {
            svm.cancel();
        }
        catch (e) { }
        (0,_sketch__WEBPACK_IMPORTED_MODULE_4__.setPopupsEnabled)(view, t === 'pan');
        if (t === 'line') {
            (0,_sketch__WEBPACK_IMPORTED_MODULE_4__.applySymbols)(svm, colorRef.current, widthRef.current);
            svm.create('polyline');
        }
        else if (t === 'polygon') {
            (0,_sketch__WEBPACK_IMPORTED_MODULE_4__.applySymbols)(svm, colorRef.current, widthRef.current);
            svm.create('polygon');
        }
        else if (t === 'label')
            clickHandleRef.current = view.on('click', onLabelClick);
        else if (t === 'select')
            clickHandleRef.current = view.on('click', onSelectClick);
    };
    const pickColor = (hex) => {
        setColor(hex);
        colorRef.current = hex;
        if (svmRef.current)
            (0,_sketch__WEBPACK_IMPORTED_MODULE_4__.applySymbols)(svmRef.current, hex, widthRef.current);
    };
    const pickWidth = (w) => {
        setWidth(w);
        widthRef.current = w;
        if (svmRef.current)
            (0,_sketch__WEBPACK_IMPORTED_MODULE_4__.applySymbols)(svmRef.current, colorRef.current, w);
    };
    // Every one of these used to return silently on its guard, which is what
    // "the buttons do nothing" actually was. Say something on every path.
    const doUndo = () => {
        const st = stateRef.current;
        if (!st) {
            say('Map not ready yet.', 'warn');
            return;
        }
        if (!st.undoStack.length) {
            say('Nothing to undo.', 'info');
            return;
        }
        (0,_sketch__WEBPACK_IMPORTED_MODULE_4__.undoSketch)(st);
        setRevision((n) => n + 1);
        say('Undone.', 'ok');
    };
    const doDelete = () => {
        var _a, _b, _c, _d;
        if ((_a = labelStateRef.current) === null || _a === void 0 ? void 0 : _a.target) {
            deleteLabelFromBox();
            setRevision((n) => n + 1);
            return;
        }
        const sel = (_c = (_b = svmRef.current) === null || _b === void 0 ? void 0 : _b.updateGraphics) === null || _c === void 0 ? void 0 : _c.length;
        if (!sel) {
            say('Tap a shape with the Select tool first.', 'info');
            return;
        }
        try {
            (_d = svmRef.current) === null || _d === void 0 ? void 0 : _d.delete();
        }
        catch (e) {
            say('Could not delete that shape.', 'err');
            return;
        }
        setRevision((n) => n + 1);
        say('Deleted.', 'ok');
    };
    // Clear wipes immediately and is undoable — no confirm dialog. (The old
    // inline confirm rendered below the Save button and three text inputs inside
    // a scrolling panel, so on a short panel it fell below the fold and Clear
    // looked dead.)
    const doClear = () => {
        const st = stateRef.current;
        if (!st) {
            say('Map not ready yet.', 'warn');
            return;
        }
        const n = st.layer.graphics.length;
        if (!n) {
            say('Nothing to clear.', 'info');
            return;
        }
        (0,_sketch__WEBPACK_IMPORTED_MODULE_4__.clearSketch)(st);
        setRevision((r) => r + 1);
        say(`Cleared ${n} item${n === 1 ? '' : 's'} — Undo restores them.`, 'ok');
    };
    // ---- save ----
    const autoTitle = () => `${cfg.clientName || 'WRI'} briefing ${new Date().toLocaleString('en-US', {
        year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false,
    })}`;
    const doSave = () => __awaiter(void 0, void 0, void 0, function* () {
        var _a, _b;
        const view = viewRef.current;
        const st = stateRef.current;
        if (!view || !st || saving)
            return;
        if (!cfg.serviceUrl) {
            say('No save layer configured — set it in the widget settings.', 'err');
            return;
        }
        hideLabelBox();
        try {
            (_a = svmRef.current) === null || _a === void 0 ? void 0 : _a.cancel();
        }
        catch (e) { }
        const sketchJson = (0,_sketch__WEBPACK_IMPORTED_MODULE_4__.serializeSketch)(view, st, webmapId(), cfg.mapKey || 'response');
        if (sketchJson === null) {
            say('Markup too complex to save for re-editing — simplify (Undo/Clear) and save again.', 'err');
            return;
        }
        // view.extent is null until the view settles; the old code guarded it on one
        // line and then dereferenced .center on the next, which is one of the ways
        // Save "failed intermittently".
        const centre = ((_b = view.extent) === null || _b === void 0 ? void 0 : _b.center) || view.center;
        if (!centre) {
            say('Map is still loading — try again in a moment.', 'warn');
            return;
        }
        // The previous save may still be missing its image. Saving again is always
        // allowed — a briefing must never be blocked — but say so, because the old
        // code silently dropped the only handle to that image-less row.
        const orphan = failedShot ? failedShot.oid : null;
        setSaving(true);
        const savedTitle = titleRef.current.trim() || autoTitle();
        try {
            // Row FIRST, image second. The old order captured the screenshot before
            // writing anything, inside the same try — so a tainted canvas or a lost
            // WebGL context lost the whole briefing. persistence.ts always documented
            // "row first, then attachment"; this makes the caller honour it.
            say('Saving markup…', 'info');
            const result = yield (0,_persistence__WEBPACK_IMPORTED_MODULE_5__.savePresentation)({
                serviceUrl: cfg.serviceUrl, portalUrl: cfg.portalUrl,
                title: savedTitle,
                author: author.trim(), clientName: cfg.clientName || '',
                projectName: project.trim(), webmapId: webmapId(),
                mapKey: cfg.mapKey || 'response',
                extentJson: view.extent ? JSON.stringify(view.extent.toJSON()) : '',
                sketchJson, center: centre, screenshotDataUrl: null,
            });
            // Now the picture. Failing here costs the image, never the briefing.
            let shotUrl = null;
            say('Capturing map…', 'info');
            try {
                const w = Math.min(Math.round(view.width * (window.devicePixelRatio || 1)), 1600);
                shotUrl = (yield withDeadline(view.takeScreenshot({
                    format: 'jpg', quality: 95, width: w,
                    height: Math.round(w * view.height / view.width),
                }), 20000, 'map capture')).dataUrl;
            }
            catch (e) {
                shotUrl = null;
            }
            const stamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            if (!shotUrl) {
                setFailedShot({ oid: result.objectId, dataUrl: null });
                say(`Saved “${savedTitle}” at ${stamp} — markup only, the map image could not be captured.`, 'warn');
            }
            else {
                const att = yield (0,_persistence__WEBPACK_IMPORTED_MODULE_5__.retryAttachment)(cfg.serviceUrl, cfg.portalUrl, result.objectId, shotUrl);
                if (att.ok) {
                    setFailedShot(null);
                    say(`Saved “${savedTitle}” at ${stamp} — markup and image are on record.`, 'ok');
                }
                else {
                    setFailedShot({ oid: result.objectId, dataUrl: shotUrl });
                    say(`Saved “${savedTitle}” at ${stamp} WITHOUT the image (${att.error}). Tap “Retry image”.`, 'warn');
                }
            }
            if (orphan) {
                say(`${statusRef.current} (note: the earlier save #${orphan} is still without its image)`, 'warn');
            }
            setTitle('');
            refreshList(); // always, not only when the archive happens to be open
        }
        catch (e) {
            say('Save failed: ' + String(e.message || e), 'err');
        }
        finally {
            setSaving(false);
        }
    });
    const doRetryAttachment = () => __awaiter(void 0, void 0, void 0, function* () {
        if (!failedShot)
            return;
        setSaving(true);
        try {
            // A capture failure leaves no dataUrl to retry — grab a fresh one.
            let dataUrl = failedShot.dataUrl;
            if (!dataUrl) {
                const view = viewRef.current;
                if (!view) {
                    say('Map not ready.', 'warn');
                    return;
                }
                say('Capturing map…', 'info');
                const w = Math.min(Math.round(view.width * (window.devicePixelRatio || 1)), 1600);
                dataUrl = (yield withDeadline(view.takeScreenshot({
                    format: 'jpg', quality: 95, width: w,
                    height: Math.round(w * view.height / view.width),
                }), 20000, 'map capture')).dataUrl;
            }
            const att = yield (0,_persistence__WEBPACK_IMPORTED_MODULE_5__.retryAttachment)(cfg.serviceUrl, cfg.portalUrl, failedShot.oid, dataUrl);
            if (att.ok) {
                setFailedShot(null);
                say('Image attached.', 'ok');
            }
            else
                say('Image retry failed: ' + att.error, 'warn');
        }
        catch (e) {
            say('Image retry failed: ' + String(e.message || e), 'warn');
        }
        finally {
            setSaving(false);
        }
    });
    // ---- saved archive ----
    const refreshList = () => __awaiter(void 0, void 0, void 0, function* () {
        if (!cfg.serviceUrl)
            return;
        setListLoading(true);
        try {
            setRows(yield (0,_persistence__WEBPACK_IMPORTED_MODULE_5__.listPresentations)(cfg.serviceUrl, cfg.portalUrl, cfg.clientName || '', 50));
        }
        catch (e) {
            say('Could not load saved briefings: ' + String(e.message || e), 'err');
        }
        finally {
            setListLoading(false);
        }
    });
    const toggleList = () => {
        const open = !listOpen;
        setListOpen(open);
        if (open && rows === null)
            refreshList();
    };
    const doLoad = (row) => {
        var _a;
        const apply = () => __awaiter(void 0, void 0, void 0, function* () {
            const view = viewRef.current;
            const st = stateRef.current;
            if (!view || !st)
                return;
            try {
                // the list no longer carries sketch_json (it was ~10 MB across 50 rows)
                say('Loading briefing…', 'info');
                const json = row.sketchJson || (yield (0,_persistence__WEBPACK_IMPORTED_MODULE_5__.loadSketchJson)(cfg.serviceUrl, row.objectId));
                st.layer.removeAll();
                st.undoStack.length = 0;
                const parsed = JSON.parse(json || '{}');
                // restoreSketch pushes its own single 'add' entry, so Undo now backs
                // out a load. Previously the stack was zeroed and nothing re-filled it,
                // which made Undo a permanent no-op after opening a saved briefing.
                (0,_sketch__WEBPACK_IMPORTED_MODULE_4__.restoreSketch)(view, st, parsed);
                setRevision((n) => n + 1);
                let note = `Loaded "${row.title}" — fully editable.`;
                if (parsed.webmapId && parsed.webmapId !== webmapId())
                    note += ' (Drawn on a different web map — positions are still georeferenced.)';
                else if (row.mapKey && row.mapKey !== (cfg.mapKey || 'response'))
                    note += ` (Saved from the ${row.mapKey} map.)`;
                say(note, 'ok');
            }
            catch (e) {
                say('Could not restore that sketch: ' + String(e.message || e), 'err');
            }
        });
        if ((_a = stateRef.current) === null || _a === void 0 ? void 0 : _a.layer.graphics.length) {
            setConfirm({ msg: 'Replace the current markup with this saved one?', yes: 'Replace', fn: apply });
        }
        else
            apply();
    };
    const doDeleteRow = (row) => {
        setConfirm({
            msg: `Delete "${row.title}"? The image goes with it.`, yes: 'Delete',
            fn: () => __awaiter(void 0, void 0, void 0, function* () {
                try {
                    yield (0,_persistence__WEBPACK_IMPORTED_MODULE_5__.deletePresentation)(cfg.serviceUrl, row.objectId);
                    setRows((prev) => (prev || []).filter((r) => r.objectId !== row.objectId));
                    say('Deleted.', 'info');
                }
                catch (e) {
                    say('Delete failed: ' + String(e.message || e), 'err');
                }
            }),
        });
    };
    // Honest affordances: gate each button on what it actually needs, not on
    // `jmv`. `revision` is in the deps by being read here — it re-renders these.
    void revision;
    const armed = !!jmv && armedRef.current;
    const canUndo = armed && !!((_a = stateRef.current) === null || _a === void 0 ? void 0 : _a.undoStack.length);
    const canClear = armed && !!((_b = stateRef.current) === null || _b === void 0 ? void 0 : _b.layer.graphics.length);
    const canDelete = armed && (!!((_c = labelStateRef.current) === null || _c === void 0 ? void 0 : _c.target) || !!((_e = (_d = svmRef.current) === null || _d === void 0 ? void 0 : _d.updateGraphics) === null || _e === void 0 ? void 0 : _e.length));
    // ---- render ----
    const statusColor = { info: C.dim, ok: '#22c55e', warn: '#f5c518', err: C.accent }[status.type];
    const fmtDate = (ms) => ms ? new Date(ms).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '';
    return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "jimu-widget", style: {
            padding: 12, overflow: 'auto', fontSize: 14, background: C.surface,
            color: C.text, fontFamily: "'Segoe UI', system-ui, sans-serif",
        }, children: [mapBinding, mapWarning, (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { display: 'flex', gap: 6, marginBottom: 8 }, children: ['pan', 'line', 'polygon', 'label', 'select'].map((t) => ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { style: toolBtn(tool === t), disabled: !jmv, onClick: () => setTool(t), children: t === 'pan' ? 'Pan' : t === 'line' ? 'Line' : t === 'polygon' ? 'Area' : t === 'label' ? 'Label' : 'Select' }, t))) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { display: 'flex', gap: 6, marginBottom: 8, alignItems: 'center', flexWrap: 'wrap' }, children: [SWATCHES.map((hex) => ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { title: hex, onClick: () => pickColor(hex), style: {
                            width: 40, height: 40, borderRadius: 8, background: hex, cursor: 'pointer',
                            border: color === hex ? `3px solid ${C.text}` : `1px solid ${C.border}`,
                            touchAction: 'manipulation',
                        } }, hex))), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("select", { value: width, onChange: (e) => pickWidth(Number(e.target.value)), style: Object.assign(Object.assign({}, inputStyle), { width: 84, minHeight: 40 }), title: "Line width", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: 2, children: "Fine" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: 3, children: "Med" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: 5, children: "Thick" })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("select", { value: textSize, onChange: (e) => setTextSize(Number(e.target.value)), style: Object.assign(Object.assign({}, inputStyle), { width: 92, minHeight: 40 }), title: "Label size", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: 11, children: "Text S" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: 14, children: "Text M" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: 18, children: "Text L" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("option", { value: 24, children: "Text XL" })] })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { display: 'flex', gap: 6, marginBottom: 10 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { style: Object.assign(Object.assign({}, btnBase), { flex: 1 }), disabled: !canUndo, onClick: doUndo, title: canUndo ? 'Undo the last change' : 'Nothing to undo', children: "Undo" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { style: Object.assign(Object.assign({}, btnBase), { flex: 1 }), disabled: !canDelete, onClick: doDelete, title: canDelete ? 'Delete the selected shape' : 'Select a shape first', children: "Delete" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { style: Object.assign(Object.assign({}, btnBase), { flex: 1 }), disabled: !canClear, onClick: doClear, title: canClear ? 'Remove all markup (undoable)' : 'Nothing to clear', children: "Clear" }), drawing && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { style: Object.assign(Object.assign({}, btnBase), { flex: 1, background: C.accent, borderColor: C.accent }), onClick: () => { var _a; try {
                            (_a = svmRef.current) === null || _a === void 0 ? void 0 : _a.complete();
                        }
                        catch (e) { } }, children: "Finish" }))] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { disabled: !jmv || saving, onClick: doSave, style: Object.assign(Object.assign({}, btnBase), { width: '100%', minHeight: 56, fontSize: 16, fontWeight: 700, background: C.accent, borderColor: C.accent, marginBottom: 6, opacity: (!jmv || saving) ? 0.6 : 1 }), children: saving ? 'Saving…' : 'Save markup' }), failedShot && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { disabled: saving, onClick: doRetryAttachment, style: Object.assign(Object.assign({}, btnBase), { width: '100%', marginBottom: 6, borderColor: '#f5c518' }), children: "Retry image" })), status.msg && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { color: statusColor, fontSize: 13, marginBottom: 8, lineHeight: 1.35 }, children: status.msg })), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 10 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", { style: Object.assign(Object.assign({}, inputStyle), { gridColumn: '1 / span 2' }), placeholder: "Title (auto if blank)", value: title, maxLength: 255, onChange: (e) => setTitle(e.target.value) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", { style: inputStyle, placeholder: "Author", value: author, maxLength: 120, onChange: (e) => setAuthor(e.target.value) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", { style: inputStyle, placeholder: "Project / incident", value: project, maxLength: 100, onChange: (e) => setProject(e.target.value) })] }), confirm && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: {
                    background: C.surfaceAlt, border: `1px solid ${C.accent}`, borderRadius: 8,
                    padding: 10, marginBottom: 10,
                }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { marginBottom: 8 }, children: confirm.msg }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { display: 'flex', gap: 6 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { style: Object.assign(Object.assign({}, btnBase), { flex: 1, background: C.accent, borderColor: C.accent }), onClick: () => { const fn = confirm.fn; setConfirm(null); fn(); }, children: confirm.yes }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { style: Object.assign(Object.assign({}, btnBase), { flex: 1 }), onClick: () => setConfirm(null), children: "Cancel" })] })] })), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { onClick: toggleList, style: Object.assign(Object.assign({}, btnBase), { width: '100%', marginBottom: 8 }), children: listOpen ? 'Hide saved briefings' : 'Saved briefings' }), listOpen && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { children: [listLoading && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { color: C.dim }, children: "Loading\u2026" }), !listLoading && rows && rows.length === 0 && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { color: C.dim }, children: ["No saved briefings for ", cfg.clientName || 'this client', " yet."] })), !listLoading && (rows || []).map((r) => ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: {
                            display: 'flex', gap: 8, alignItems: 'center', padding: '8px 6px',
                            borderBottom: `1px solid ${C.border}`,
                        }, children: [r.thumbUrl
                                ? (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("img", { src: r.thumbUrl, alt: "", loading: "lazy", decoding: "async", style: { width: 64, height: 44, objectFit: 'cover', borderRadius: 4, flexShrink: 0 } })
                                : (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { width: 64, height: 44, background: C.surfaceAlt, borderRadius: 4, flexShrink: 0 } }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { flex: 1, minWidth: 0 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }, children: r.title }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { color: C.dim, fontSize: 12 }, children: [fmtDate(r.createdDate), r.author ? ` · ${r.author}` : '', r.mapKey === 'wildfire' ? ' · wildfire map' : ''] })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { style: Object.assign(Object.assign({}, btnBase), { minWidth: 60 }), onClick: () => doLoad(r), children: "Load" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { style: Object.assign(Object.assign({}, btnBase), { minWidth: 44, color: '#f08080' }), onClick: () => doDeleteRow(r), children: "\u2715" })] }, r.objectId))), !listLoading && rows && rows.length > 0 && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { style: Object.assign(Object.assign({}, btnBase), { width: '100%', marginTop: 8 }), onClick: refreshList, children: "Refresh" }))] }))] }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Widget);
function __set_webpack_public_path__(url) { __webpack_require__.p = url; }

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9wcmVzZW50YXRpb24tbW9kZS9kaXN0L3J1bnRpbWUvd2lkZ2V0LmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7Ozs7Ozs7O0dBUUc7QUFDZ0Q7QUFDWjtBQUNXO0FBQ3dCO0FBRW5FLE1BQU0sU0FBUyxHQUFHLE9BQU87QUFFaEMsNkVBQTZFO0FBQzdFLDBFQUEwRTtBQUMxRSxNQUFNLFNBQVMsR0FBMkI7SUFDeEMsS0FBSyxFQUFFLEdBQUcsRUFBRSxNQUFNLEVBQUUsR0FBRyxFQUFFLFdBQVcsRUFBRSxFQUFFLEVBQUUsWUFBWSxFQUFFLEdBQUc7SUFDM0QsU0FBUyxFQUFFLEVBQUUsRUFBRSxPQUFPLEVBQUUsRUFBRSxFQUFFLFdBQVcsRUFBRSxJQUFJLEVBQUUsV0FBVyxFQUFFLE1BQU0sRUFBRSxTQUFTLEVBQUUsRUFBRTtDQUNsRjtBQUVELFNBQVMsT0FBTyxDQUFDLEtBQTBCO0lBQ3pDLE1BQU0sR0FBRyxHQUF3QixFQUFFO0lBQ25DLEtBQUssTUFBTSxDQUFDLElBQUksTUFBTSxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsRUFBRSxDQUFDO1FBQ25DLE1BQU0sQ0FBQyxHQUFHLEtBQUssQ0FBQyxDQUFDLENBQUM7UUFDbEIsMEVBQTBFO1FBQzFFLG9FQUFvRTtRQUNwRSxtRUFBbUU7UUFDbkUsSUFBSSxDQUFDLEtBQUssYUFBYSxFQUFFLENBQUM7WUFBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDO1lBQUMsU0FBUTtRQUFDLENBQUM7UUFDakQsR0FBRyxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUMsT0FBTyxDQUFDLEtBQUssUUFBUSxJQUFJLFNBQVMsQ0FBQyxDQUFDLENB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bnNpb25zL3dpZGdldHMvcHJlc2VudGF0aW9uLW1vZGUvc3JjL3J1bnRpbWUvcGVyc2lzdGVuY2UudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL3ByZXNlbnRhdGlvbi1tb2RlL3NyYy9ydW50aW1lL3NrZXRjaC50cyIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvR3JhcGhpY1wiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiZXNyaS9nZW9tZXRyeS9FeHRlbnRcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvZ2VvbWV0cnkvUG9pbnRcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvZ2VvbWV0cnkvc3VwcG9ydC9qc29uVXRpbHNcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvZ2VvbWV0cnkvc3VwcG9ydC93ZWJNZXJjYXRvclV0aWxzXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL2lkZW50aXR5L0lkZW50aXR5TWFuYWdlclwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiZXNyaS9sYXllcnMvRmVhdHVyZUxheWVyXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL2xheWVycy9HcmFwaGljc0xheWVyXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL3N5bWJvbHMvc3VwcG9ydC9qc29uVXRpbHNcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvd2lkZ2V0cy9Ta2V0Y2gvU2tldGNoVmlld01vZGVsXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWNvcmVcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtY29yZS9lbW90aW9uXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJ3aWRnZXRzL3NoYXJlZC1jb2RlL21hcC12aWV3XCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9oYXNPd25Qcm9wZXJ0eSBzaG9ydGhhbmQiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL3B1YmxpY1BhdGgiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL2ppbXUtY29yZS9saWIvc2V0LXB1YmxpYy1wYXRoLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9wcmVzZW50YXRpb24tbW9kZS9zcmMvcnVudGltZS93aWRnZXQudHN4Il0sInNvdXJjZXNDb250ZW50IjpbIi8qKlxyXG4gKiBXUklfUHJlc2VudGF0aW9ucyBwZXJzaXN0ZW5jZTogcm93IGluc2VydCB2aWEgRmVhdHVyZUxheWVyLmFwcGx5RWRpdHMsIEpQRUdcclxuICogYXR0YWNobWVudCB2aWEgUkVTVCBhZGRBdHRhY2htZW50ICh0aGUgSlMgQVBJIEZlYXR1cmVMYXllciBoYXMgbm9cclxuICogYXR0YWNobWVudC1hZGQpLCBsaXN0L2xvYWQvZGVsZXRlIGZvciB0aGUgc2F2ZWQtYnJpZWZpbmdzIGFyY2hpdmUuXHJcbiAqXHJcbiAqIFRoZSBhdHRhY2htZW50IFBPU1QgaXMgd3JhcHBlZCBpbiBhIDYwcyB0aW1lb3V0IOKAlCBhIHN0YWxsZWQgdXBsb2FkIG9uIHdlYWtcclxuICogY29ubmVjdGl2aXR5IG11c3QgZmFpbCBsb3VkbHksIG5ldmVyIGhhbmcgdGhlIHNhdmUgKDIwMjYtMDctMjMgTGliYnkgbGVzc29uXHJcbiAqIGZyb20gdGhlIGFzc2V0LXJlYWRpbmVzcyBET1QgZm9ybXMpLlxyXG4gKi9cclxuaW1wb3J0IEZlYXR1cmVMYXllciBmcm9tICdlc3JpL2xheWVycy9GZWF0dXJlTGF5ZXInXHJcbmltcG9ydCBQb2ludCBmcm9tICdlc3JpL2dlb21ldHJ5L1BvaW50J1xyXG5pbXBvcnQgZXNyaUlkIGZyb20gJ2VzcmkvaWRlbnRpdHkvSWRlbnRpdHlNYW5hZ2VyJ1xyXG5pbXBvcnQgKiBhcyB3ZWJNZXJjYXRvclV0aWxzIGZyb20gJ2VzcmkvZ2VvbWV0cnkvc3VwcG9ydC93ZWJNZXJjYXRvclV0aWxzJ1xyXG5cclxuZXhwb3J0IGNvbnN0IEFQUF9CVUlMRCA9ICcxLjEuMCdcclxuXHJcbi8vIEZpZWxkIGxlbmd0aHMgZnJvbSBjcmVhdGVfcHJlc2VudGF0aW9uX2xheWVyLnB5IOKAlCB0cmltIGJlZm9yZSBpbnNlcnQ7IEFHT0xcclxuLy8gZW5mb3JjZXMgbGVuZ3RoIG9uIHdyaXRlIGFuZCBhIDQwMCBoZXJlIHdvdWxkIGxvc2UgdGhlIGJyaWVmaW5nIG1hcmt1cC5cclxuY29uc3QgRklFTERfTEVOOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge1xyXG4gIHRpdGxlOiAyNTUsIGF1dGhvcjogMTIwLCBjbGllbnRfbmFtZTogNTAsIHByb2plY3RfbmFtZTogMTAwLFxyXG4gIHdlYm1hcF9pZDogNjQsIG1hcF9rZXk6IDMyLCBleHRlbnRfanNvbjogMjAwMCwgc2tldGNoX2pzb246IDIwMDAwMCwgYXBwX2J1aWxkOiAzMixcclxufVxyXG5cclxuZnVuY3Rpb24gdHJpbW1lZChhdHRyczogUmVjb3JkPHN0cmluZywgYW55Pik6IFJlY29yZDxzdHJpbmcsIGFueT4ge1xyXG4gIGNvbnN0IG91dDogUmVjb3JkPHN0cmluZywgYW55PiA9IHt9XHJcbiAgZm9yIChjb25zdCBrIG9mIE9iamVjdC5rZXlzKGF0dHJzKSkge1xyXG4gICAgY29uc3QgdiA9IGF0dHJzW2tdXHJcbiAgICAvLyBza2V0Y2hfanNvbiBtdXN0IG5ldmVyIGJlIHNsaWNlZDogYSB0cnVuY2F0ZWQgcGF5bG9hZCBzdGlsbCB3cml0ZXMsIGJ1dFxyXG4gICAgLy8gSlNPTi5wYXJzZSBmYWlscyBvbiBsb2FkLCBpLmUuIGEgc2lsZW50bHkgY29ycnVwdCBicmllZmluZy4gSXQgaXNcclxuICAgIC8vIHByZS1mbGlnaHQgY2hlY2tlZCBhZ2FpbnN0IFNLRVRDSF9KU09OX01BWCBpbiBza2V0Y2gudHMgaW5zdGVhZC5cclxuICAgIGlmIChrID09PSAnc2tldGNoX2pzb24nKSB7IG91dFtrXSA9IHY7IGNvbnRpbnVlIH1cclxuICAgIG91dFtrXSA9ICh0eXBlb2YgdiA9PT0gJ3N0cmluZycgJiYgRklFTERfTEVOW2tdKSA/IHYuc2xpY2UoMCwgRklFTERfTEVOW2tdKSA6IHZcclxuICB9XHJcbiAgcmV0dXJuIG91dFxyXG59XHJcblxyXG4vKiogUHJvbWlzZS5yYWNlIHdpdGggYSB0aW1lb3V0IHRoYXQgQ0xFQVJTIGl0cyB0aW1lci4gVXNlIGB3aXRoQWJvcnRgIGZvclxyXG4gKiAgZmV0Y2hlczogcmFjaW5nIGFsb25lIGxlYXZlcyB0aGUgcmVxdWVzdCBpbiBmbGlnaHQsIHNvIGEgdGltZWQtb3V0IHVwbG9hZFxyXG4gKiAgdGhlIHVzZXIgdGhlbiByZXRyaWVzIGNvdWxkIGxhbmQgdHdpY2UuICovXHJcbmZ1bmN0aW9uIHdpdGhUaW1lb3V0PFQ+KHA6IFByb21pc2U8VD4sIG1zOiBudW1iZXIsIGxhYmVsOiBzdHJpbmcpOiBQcm9taXNlPFQ+IHtcclxuICBsZXQgdDogYW55XHJcbiAgY29uc3QgdGltZXIgPSBuZXcgUHJvbWlzZTxUPigoXywgcmVqKSA9PiB7XHJcbiAgICB0ID0gc2V0VGltZW91dCgoKSA9PiByZWoobmV3IEVycm9yKGAke2xhYmVsfSB0aW1lZCBvdXQgYWZ0ZXIgJHttcyAvIDEwMDB9c2ApKSwgbXMpXHJcbiAgfSlcclxuICByZXR1cm4gUHJvbWlzZS5yYWNlKFtwLCB0aW1lcl0pLmZpbmFsbHkoKCkgPT4gY2xlYXJUaW1lb3V0KHQpKSBhcyBQcm9taXNlPFQ+XHJcbn1cclxuXHJcbi8qKiBmZXRjaCB3aXRoIGEgcmVhbCBhYm9ydCBvbiB0aW1lb3V0LiAqL1xyXG5hc3luYyBmdW5jdGlvbiB3aXRoQWJvcnQodXJsOiBzdHJpbmcsIGluaXQ6IFJlcXVlc3RJbml0LCBtczogbnVtYmVyLCBsYWJlbDogc3RyaW5nKTogUHJvbWlzZTxhbnk+IHtcclxuICBjb25zdCBhYyA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKVxyXG4gIGNvbnN0IHQgPSBzZXRUaW1lb3V0KCgpID0+IGFjLmFib3J0KCksIG1zKVxyXG4gIHRyeSB7XHJcbiAgICBjb25zdCByID0gYXdhaXQgZmV0Y2godXJsLCB7IC4uLmluaXQsIHNpZ25hbDogYWMuc2lnbmFsIH0pXHJcbiAgICByZXR1cm4gYXdhaXQgci5qc29uKClcclxuICB9IGNhdGNoIChlKSB7XHJcbiAgICBpZiAoKGUgYXMgYW55KT8ubmFtZSA9PT0gJ0Fib3J0RXJyb3InKSB0aHJvdyBuZXcgRXJyb3IoYCR7bGFiZWx9IHRpbWVkIG91dCBhZnRlciAke21zIC8gMTAwMH1zYClcclxuICAgIHRocm93IGVcclxuICB9IGZpbmFsbHkge1xyXG4gICAgY2xlYXJUaW1lb3V0KHQpXHJcbiAgfVxyXG59XHJcblxyXG4vKiogVXBsb2FkIHRoZSBKUEVHIHRvIGEgcm93LiBSZXR1cm5zIGEgcmVzdWx0IGluc3RlYWQgb2YgdGhyb3dpbmcgc28gdGhlXHJcbiAqICBjYWxsZXIgY2FuIHJlcG9ydCBcInNhdmVkLCBpbWFnZSBmYWlsZWRcIiB3aXRob3V0IGxvc2luZyB0aGUgYnJpZWZpbmcuICovXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBhdHRhY2hTY3JlZW5zaG90KFxyXG4gIHNlcnZpY2VVcmw6IHN0cmluZywgcG9ydGFsVXJsOiBzdHJpbmcsIG9iamVjdElkOiBudW1iZXIsIGRhdGFVcmw6IHN0cmluZyxcclxuKTogUHJvbWlzZTx7IG9rOiBib29sZWFuLCBlcnJvcj86IHN0cmluZyB9PiB7XHJcbiAgdHJ5IHtcclxuICAgIGlmICghKG9iamVjdElkID4gMCkpIHRocm93IG5ldyBFcnJvcignYmFkIG9iamVjdElkICcgKyBvYmplY3RJZClcclxuICAgIGNvbnN0IGJsb2IgPSBhd2FpdCB3aXRoVGltZW91dChmZXRjaChkYXRhVXJsKS50aGVuKChyKSA9PiByLmJsb2IoKSksIDE1MDAwLCAnc2NyZWVuc2hvdCBlbmNvZGUnKVxyXG4gICAgY29uc3QgdG9rZW4gPSBhd2FpdCBnZXRUb2tlbihwb3J0YWxVcmwpXHJcbiAgICBjb25zdCBmZCA9IG5ldyBGb3JtRGF0YSgpXHJcbiAgICBmZC5hcHBlbmQoJ2F0dGFjaG1lbnQnLCBuZXcgRmlsZShbYmxvYl0sICdjYXB0dXJlLmpwZycsIHsgdHlwZTogJ2ltYWdlL2pwZWcnIH0pKVxyXG4gICAgZmQuYXBwZW5kKCdmJywgJ2pzb24nKVxyXG4gICAgZmQuYXBwZW5kKCd0b2tlbicsIHRva2VuKVxyXG4gICAgY29uc3QgdXAgPSBhd2FpdCB3aXRoQWJvcnQoYCR7c2VydmljZVVybH0vJHtvYmplY3RJZH0vYWRkQXR0YWNobWVudGAsXHJcbiAgICAgIHsgbWV0aG9kOiAnUE9TVCcsIGJvZHk6IGZkIH0sIDYwMDAwLCAnaW1hZ2UgdXBsb2FkJylcclxuICAgIGlmICghKHVwLmFkZEF0dGFjaG1lbnRSZXN1bHQgfHwge30pLnN1Y2Nlc3MpIHtcclxuICAgICAgdGhyb3cgbmV3IEVycm9yKCh1cC5lcnJvciAmJiB1cC5lcnJvci5tZXNzYWdlKSB8fCAnYWRkQXR0YWNobWVudCByZWplY3RlZCcpXHJcbiAgICB9XHJcbiAgICByZXR1cm4geyBvazogdHJ1ZSB9XHJcbiAgfSBjYXRjaCAoZSkge1xyXG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBlcnJvcjogU3RyaW5nKChlIGFzIEVycm9yKS5tZXNzYWdlIHx8IGUpIH1cclxuICB9XHJcbn1cclxuXHJcbmFzeW5jIGZ1bmN0aW9uIGdldFRva2VuKHBvcnRhbFVybDogc3RyaW5nKTogUHJvbWlzZTxzdHJpbmc+IHtcclxuICBjb25zdCBjcmVkID0gYXdhaXQgZXNyaUlkLmdldENyZWRlbnRpYWwocG9ydGFsVXJsICsgJy9zaGFyaW5nJylcclxuICByZXR1cm4gY3JlZC50b2tlblxyXG59XHJcblxyXG5leHBvcnQgaW50ZXJmYWNlIFNhdmVJbnB1dCB7XHJcbiAgc2VydmljZVVybDogc3RyaW5nXHJcbiAgcG9ydGFsVXJsOiBzdHJpbmdcclxuICB0aXRsZTogc3RyaW5nXHJcbiAgYXV0aG9yOiBzdHJpbmdcclxuICBjbGllbnROYW1lOiBzdHJpbmdcclxuICBwcm9qZWN0TmFtZTogc3RyaW5nXHJcbiAgd2VibWFwSWQ6IHN0cmluZ1xyXG4gIG1hcEtleTogc3RyaW5nXHJcbiAgZXh0ZW50SnNvbjogc3RyaW5nXHJcbiAgc2tldGNoSnNvbjogc3RyaW5nXHJcbiAgY2VudGVyOiBfX2VzcmkuUG9pbnQgICAgICAgICAvLyB2aWV3IGV4dGVudCBjZW50ZXIsIGFueSBTUlxyXG4gIC8qKiBudWxsID0gY2FsbGVyIGF0dGFjaGVzIHRoZSBpbWFnZSBpdHNlbGYsIGFmdGVyIHRoZSByb3cgZXhpc3RzICovXHJcbiAgc2NyZWVuc2hvdERhdGFVcmw6IHN0cmluZyB8IG51bGxcclxufVxyXG5cclxuZXhwb3J0IGludGVyZmFjZSBTYXZlUmVzdWx0IHsgb2JqZWN0SWQ6IG51bWJlciwgYXR0YWNobWVudE9rOiBib29sZWFuLCBhdHRhY2htZW50RXJyb3I/OiBzdHJpbmcgfVxyXG5cclxuLyoqIFJvdyBmaXJzdCwgdGhlbiBhdHRhY2htZW50IOKAlCBhIHRpbWVkLW91dCBpbWFnZSBzdGlsbCBsZWF2ZXMgYSB2YWxpZCBzYXZlLiAqL1xyXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVByZXNlbnRhdGlvbihpbnB1dDogU2F2ZUlucHV0KTogUHJvbWlzZTxTYXZlUmVzdWx0PiB7XHJcbiAgbGV0IGdlb206IF9fZXNyaS5Qb2ludCA9IGlucHV0LmNlbnRlclxyXG4gIHRyeSB7XHJcbiAgICBpZiAoZ2VvbS5zcGF0aWFsUmVmZXJlbmNlICYmIChnZW9tLnNwYXRpYWxSZWZlcmVuY2UgYXMgYW55KS5pc1dlYk1lcmNhdG9yKSB7XHJcbiAgICAgIGdlb20gPSB3ZWJNZXJjYXRvclV0aWxzLndlYk1lcmNhdG9yVG9HZW9ncmFwaGljKGdlb20pIGFzIF9fZXNyaS5Qb2ludFxyXG4gICAgfVxyXG4gIH0gY2F0Y2ggKGUpIHsgLyogc2F2ZSB3aXRoIG9yaWdpbmFsIFNSIOKAlCBzZXJ2ZXIgcHJvamVjdHMgKi8gfVxyXG4gIGNvbnN0IHBvaW50ID0gbmV3IFBvaW50KHsgeDogZ2VvbS54LCB5OiBnZW9tLnksIHNwYXRpYWxSZWZlcmVuY2U6IHsgd2tpZDogNDMyNiB9IH0pXHJcblxyXG4gIGNvbnN0IGZsID0gbmV3IEZlYXR1cmVMYXllcih7IHVybDogaW5wdXQuc2VydmljZVVybCB9KVxyXG4gIGNvbnN0IGF0dHJzID0gdHJpbW1lZCh7XHJcbiAgICB0aXRsZTogaW5wdXQudGl0bGUsIGF1dGhvcjogaW5wdXQuYXV0aG9yLFxyXG4gICAgY2xpZW50X25hbWU6IGlucHV0LmNsaWVudE5hbWUsIHByb2plY3RfbmFtZTogaW5wdXQucHJvamVjdE5hbWUsXHJcbiAgICB3ZWJtYXBfaWQ6IGlucHV0LndlYm1hcElkLCBtYXBfa2V5OiBpbnB1dC5tYXBLZXksXHJcbiAgICBleHRlbnRfanNvbjogaW5wdXQuZXh0ZW50SnNvbiwgc2tldGNoX2pzb246IGlucHV0LnNrZXRjaEpzb24sXHJcbiAgICBhcHBfYnVpbGQ6IEFQUF9CVUlMRCxcclxuICB9KVxyXG4gIGNvbnN0IGVkaXRzID0gYXdhaXQgZmwuYXBwbHlFZGl0cyh7IGFkZEZlYXR1cmVzOiBbeyBnZW9tZXRyeTogcG9pbnQsIGF0dHJpYnV0ZXM6IGF0dHJzIH0gYXMgYW55XSB9KVxyXG4gIGNvbnN0IHJlczogYW55ID0gKGVkaXRzLmFkZEZlYXR1cmVSZXN1bHRzIHx8IFtdKVswXVxyXG4gIC8vIFNvbWUgc2VydmVyIHZlcnNpb25zIHJlcG9ydCBmYWlsdXJlIGFzIHN1Y2Nlc3M6ZmFsc2Ugd2l0aCBOTyBlcnJvciBvYmplY3RcclxuICAvLyBhbmQgb2JqZWN0SWQ6LTEuIFRlc3RpbmcgcmVzLmVycm9yIGFsb25lIGxldCB0aGF0IHRocm91Z2gsIGFuZCB0aGUgLTEgdGhlblxyXG4gIC8vIHdlbnQgb24gdG8gYSBib2d1cyBhZGRBdHRhY2htZW50IFBPU1Qgd2hpbGUgdGhlIHVzZXIgd2FzIHRvbGQgXCJTYXZlZFwiLlxyXG4gIGlmICghcmVzIHx8IHJlcy5lcnJvciB8fCByZXMuc3VjY2VzcyA9PT0gZmFsc2UgfHwgIShyZXMub2JqZWN0SWQgPiAwKSkge1xyXG4gICAgdGhyb3cgbmV3IEVycm9yKCdTYXZlIGZhaWxlZDogJyArIChyZXMgJiYgcmVzLmVycm9yID8gcmVzLmVycm9yLm1lc3NhZ2UgOiAnc2VydmVyIHJlamVjdGVkIHRoZSByb3cnKSlcclxuICB9XHJcbiAgY29uc3Qgb2JqZWN0SWQgPSByZXMub2JqZWN0SWQgYXMgbnVtYmVyXHJcblxyXG4gIC8vIE5vIGltYWdlIHN1cHBsaWVkOiB0aGUgcm93IGlzIHRoZSBzYXZlLiBUaGUgY2FsbGVyIGNhcHR1cmVzIGFuZCBhdHRhY2hlc1xyXG4gIC8vIGFmdGVyd2FyZHMsIHNvIGEgY2FwdHVyZSBmYWlsdXJlIGNhbiBuZXZlciBjb3N0IHRoZSBicmllZmluZy5cclxuICBpZiAoIWlucHV0LnNjcmVlbnNob3REYXRhVXJsKSByZXR1cm4geyBvYmplY3RJZCwgYXR0YWNobWVudE9rOiBmYWxzZSwgYXR0YWNobWVudEVycm9yOiAnZGVmZXJyZWQnIH1cclxuXHJcbiAgY29uc3QgYXR0ID0gYXdhaXQgYXR0YWNoU2NyZWVuc2hvdChpbnB1dC5zZXJ2aWNlVXJsLCBpbnB1dC5wb3J0YWxVcmwsIG9iamVjdElkLCBpbnB1dC5zY3JlZW5zaG90RGF0YVVybClcclxuICByZXR1cm4gYXR0Lm9rXHJcbiAgICA/IHsgb2JqZWN0SWQsIGF0dGFjaG1lbnRPazogdHJ1ZSB9XHJcbiAgICA6IHsgb2JqZWN0SWQsIGF0dGFjaG1lbnRPazogZmFsc2UsIGF0dGFjaG1lbnRFcnJvcjogYXR0LmVycm9yIH1cclxufVxyXG5cclxuLyoqIFJldHJ5IHRoZSBpbWFnZSBvbiBhIHJvdyB3aG9zZSBhdHRhY2htZW50IGZhaWxlZCBhdCBzYXZlIHRpbWUuICovXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiByZXRyeUF0dGFjaG1lbnQoXHJcbiAgc2VydmljZVVybDogc3RyaW5nLCBwb3J0YWxVcmw6IHN0cmluZywgb2JqZWN0SWQ6IG51bWJlciwgZGF0YVVybDogc3RyaW5nLFxyXG4pOiBQcm9taXNlPHsgb2s6IGJvb2xlYW4sIGVycm9yPzogc3RyaW5nIH0+IHtcclxuICByZXR1cm4gYXR0YWNoU2NyZWVuc2hvdChzZXJ2aWNlVXJsLCBwb3J0YWxVcmwsIG9iamVjdElkLCBkYXRhVXJsKVxyXG59XHJcblxyXG5leHBvcnQgaW50ZXJmYWNlIFNhdmVkUm93IHtcclxuICBvYmplY3RJZDogbnVtYmVyXHJcbiAgdGl0bGU6IHN0cmluZ1xyXG4gIGF1dGhvcjogc3RyaW5nXHJcbiAgcHJvamVjdE5hbWU6IHN0cmluZ1xyXG4gIHdlYm1hcElkOiBzdHJpbmdcclxuICBtYXBLZXk6IHN0cmluZ1xyXG4gIGV4dGVudEpzb246IHN0cmluZ1xyXG4gIHNrZXRjaEpzb246IHN0cmluZ1xyXG4gIGNyZWF0ZWREYXRlOiBudW1iZXIgfCBudWxsXHJcbiAgdGh1bWJVcmw/OiBzdHJpbmdcclxufVxyXG5cclxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxpc3RQcmVzZW50YXRpb25zKHNlcnZpY2VVcmw6IHN0cmluZywgcG9ydGFsVXJsOiBzdHJpbmcsIGNsaWVudE5hbWU6IHN0cmluZywgbWF4ID0gNTApOiBQcm9taXNlPFNhdmVkUm93W10+IHtcclxuICBjb25zdCBmbCA9IG5ldyBGZWF0dXJlTGF5ZXIoeyB1cmw6IHNlcnZpY2VVcmwgfSlcclxuICBjb25zdCBxID0gZmwuY3JlYXRlUXVlcnkoKVxyXG4gIHEud2hlcmUgPSBgY2xpZW50X25hbWUgPSAnJHtjbGllbnROYW1lLnJlcGxhY2UoLycvZywgXCInJ1wiKX0nYFxyXG4gIC8vIHNrZXRjaF9qc29uIGlzIGRlbGliZXJhdGVseSBOT1QgcmVxdWVzdGVkOiBpdCBjYW4gYmUgMjAwIEtCIHBlciByb3cgYW5kXHJcbiAgLy8gNTAgcm93cyB3b3VsZCBob2xkIH4xMCBNQiBvZiBzdHJpbmdzIGluIHN0YXRlIGp1c3QgdG8gZHJhdyBhIHRpdGxlIGxpc3QuXHJcbiAgLy8gbG9hZFNrZXRjaEpzb24oKSBmZXRjaGVzIHRoZSBvbmUgcm93IHRoZSB1c2VyIGFjdHVhbGx5IG9wZW5zLlxyXG4gIHEub3V0RmllbGRzID0gWydPQkpFQ1RJRCcsICd0aXRsZScsICdhdXRob3InLCAncHJvamVjdF9uYW1lJywgJ3dlYm1hcF9pZCcsICdtYXBfa2V5JywgJ2V4dGVudF9qc29uJywgJ2NyZWF0ZWRfZGF0ZSddXHJcbiAgcS5vcmRlckJ5RmllbGRzID0gWydjcmVhdGVkX2RhdGUgREVTQyddIGFzIGFueVxyXG4gIHEucmV0dXJuR2VvbWV0cnkgPSBmYWxzZVxyXG4gIDsocSBhcyBhbnkpLm51bSA9IG1heFxyXG4gIGNvbnN0IGZzID0gYXdhaXQgZmwucXVlcnlGZWF0dXJlcyhxKVxyXG4gIGNvbnN0IHJvd3M6IFNhdmVkUm93W10gPSBmcy5mZWF0dXJlcy5tYXAoKGYpID0+ICh7XHJcbiAgICBvYmplY3RJZDogZi5hdHRyaWJ1dGVzLk9CSkVDVElELFxyXG4gICAgdGl0bGU6IGYuYXR0cmlidXRlcy50aXRsZSB8fCAnKHVudGl0bGVkKScsXHJcbiAgICBhdXRob3I6IGYuYXR0cmlidXRlcy5hdXRob3IgfHwgJycsXHJcbiAgICBwcm9qZWN0TmFtZTogZi5hdHRyaWJ1dGVzLnByb2plY3RfbmFtZSB8fCAnJyxcclxuICAgIHdlYm1hcElkOiBmLmF0dHJpYnV0ZXMud2VibWFwX2lkIHx8ICcnLFxyXG4gICAgbWFwS2V5OiBmLmF0dHJpYnV0ZXMubWFwX2tleSB8fCAnJyxcclxuICAgIGV4dGVudEpzb246IGYuYXR0cmlidXRlcy5leHRlbnRfanNvbiB8fCAnJyxcclxuICAgIHNrZXRjaEpzb246ICcnLCAgIC8vIGZldGNoZWQgb24gZGVtYW5kIOKAlCBzZWUgbG9hZFNrZXRjaEpzb25cclxuICAgIGNyZWF0ZWREYXRlOiBmLmF0dHJpYnV0ZXMuY3JlYXRlZF9kYXRlIHx8IG51bGwsXHJcbiAgfSkpXHJcbiAgLy8gT25lIHF1ZXJ5QXR0YWNobWVudHMgY2FsbCBmb3IgdGh1bWJuYWlscyAobm90IE4gZmV0Y2hlcykuIEJlc3QtZWZmb3J0LlxyXG4gIGlmIChyb3dzLmxlbmd0aCkge1xyXG4gICAgdHJ5IHtcclxuICAgICAgY29uc3QgdG9rZW4gPSBhd2FpdCBnZXRUb2tlbihwb3J0YWxVcmwpXHJcbiAgICAgIGNvbnN0IGluZm9zOiBhbnkgPSBhd2FpdCAoZmwgYXMgYW55KS5xdWVyeUF0dGFjaG1lbnRzKHsgb2JqZWN0SWRzOiByb3dzLm1hcCgocikgPT4gci5vYmplY3RJZCkgfSlcclxuICAgICAgZm9yIChjb25zdCByIG9mIHJvd3MpIHtcclxuICAgICAgICBjb25zdCBsaXN0ID0gaW5mb3Nbci5vYmplY3RJZF1cclxuICAgICAgICBpZiAobGlzdCAmJiBsaXN0Lmxlbmd0aCkgci50aHVtYlVybCA9IGAke2xpc3RbMF0udXJsfSR7bGlzdFswXS51cmwuaW5kZXhPZignPycpID4gLTEgPyAnJicgOiAnPyd9dG9rZW49JHt0b2tlbn1gXHJcbiAgICAgIH1cclxuICAgIH0gY2F0Y2ggKGUpIHsgLyogdGh1bWJuYWlscyBhcmUgb3B0aW9uYWwgKi8gfVxyXG4gIH1cclxuICByZXR1cm4gcm93c1xyXG59XHJcblxyXG4vKiogRmV0Y2ggdGhlIHNrZXRjaCBwYXlsb2FkIGZvciBPTkUgcm93LCBhdCBMb2FkIHRpbWUuICovXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU2tldGNoSnNvbihzZXJ2aWNlVXJsOiBzdHJpbmcsIG9iamVjdElkOiBudW1iZXIpOiBQcm9taXNlPHN0cmluZz4ge1xyXG4gIGNvbnN0IGZsID0gbmV3IEZlYXR1cmVMYXllcih7IHVybDogc2VydmljZVVybCB9KVxyXG4gIGNvbnN0IHEgPSBmbC5jcmVhdGVRdWVyeSgpXHJcbiAgcS53aGVyZSA9IGBPQkpFQ1RJRCA9ICR7b2JqZWN0SWR9YFxyXG4gIHEub3V0RmllbGRzID0gWydza2V0Y2hfanNvbiddXHJcbiAgcS5yZXR1cm5HZW9tZXRyeSA9IGZhbHNlXHJcbiAgY29uc3QgZnMgPSBhd2FpdCBmbC5xdWVyeUZlYXR1cmVzKHEpXHJcbiAgcmV0dXJuIChmcy5mZWF0dXJlc1swXT8uYXR0cmlidXRlcz8uc2tldGNoX2pzb24pIHx8ICcnXHJcbn1cclxuXHJcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVQcmVzZW50YXRpb24oc2VydmljZVVybDogc3RyaW5nLCBvYmplY3RJZDogbnVtYmVyKTogUHJvbWlzZTx2b2lkPiB7XHJcbiAgY29uc3QgZmwgPSBuZXcgRmVhdHVyZUxheWVyKHsgdXJsOiBzZXJ2aWNlVXJsIH0pXHJcbiAgY29uc3QgZWRpdHMgPSBhd2FpdCBmbC5hcHBseUVkaXRzKHsgZGVsZXRlRmVhdHVyZXM6IFt7IG9iamVjdElkIH0gYXMgYW55XSB9KVxyXG4gIGNvbnN0IHJlczogYW55ID0gKGVkaXRzLmRlbGV0ZUZlYXR1cmVSZXN1bHRzIHx8IFtdKVswXVxyXG4gIGlmICghcmVzIHx8IHJlcy5lcnJvciB8fCByZXMuc3VjY2VzcyA9PT0gZmFsc2UpIHtcclxuICAgIHRocm93IG5ldyBFcnJvcignRGVsZXRlIGZhaWxlZDogJyArIChyZXMgJiYgcmVzLmVycm9yID8gcmVzLmVycm9yLm1lc3NhZ2UgOiAnc2VydmVyIHJlamVjdGVkIHRoZSBkZWxldGUnKSlcclxuICB9XHJcbn1cclxuIiwiLyoqXHJcbiAqIFByZXNlbnRhdGlvbiBNb2RlIHNrZXRjaCBlbmdpbmUg4oCUIHBvcnQgb2YgdGhlIElDUyAyMDEgTGl2ZSBNYXAgdG9vbHNcclxuICogKG9wcy1kYXNoYm9hcmQvVjJMaXZlTWFwLmh0bWwpIGludG8gYSBub24tUmVhY3QgbW9kdWxlLlxyXG4gKlxyXG4gKiBHcmFwaGljcyBsaXZlIG9uIGEgY2xpZW50LXNpZGUgR3JhcGhpY3NMYXllciB0aGF0IGlzIE5FVkVSIHdyaXR0ZW4gdG8gdGhlXHJcbiAqIHdlYm1hcCdzIGxheWVycy4gU3RhdGUgaXMga2VwdCBpbiBhIG1vZHVsZS1zY29wZSByZWdpc3RyeSBrZXllZCBieSB0aGVcclxuICogSmltdU1hcFZpZXcgaWQgc28gZHJhd2luZ3Mgc3Vydml2ZSB0aGUgd2lkZ2V0J3MgcGFuZWwgYmVpbmcgY2xvc2VkIGFuZFxyXG4gKiByZW9wZW5lZC4gTk9URTogRXhCIGRvZXMgTk9UIHVubW91bnQgYSB3aWRnZXQgb24gcGFuZWwgY2xvc2UgLSB0aGUgV2lkZ2V0XHJcbiAqIENvbnRyb2xsZXIgdXNlcyBrZWVwTW91bnQ6dHJ1ZSAtIHNvIHRoZSBTa2V0Y2hWaWV3TW9kZWwgaXMgYXJtZWQgYW5kXHJcbiAqIGRpc2FybWVkIGZyb20gcHJvcHMuc3RhdGUgaW4gd2lkZ2V0LnRzeCwgbm90IGZyb20gUmVhY3QgbW91bnQvdW5tb3VudC5cclxuICovXHJcbmltcG9ydCBHcmFwaGljc0xheWVyIGZyb20gJ2VzcmkvbGF5ZXJzL0dyYXBoaWNzTGF5ZXInXHJcbmltcG9ydCBTa2V0Y2hWaWV3TW9kZWwgZnJvbSAnZXNyaS93aWRnZXRzL1NrZXRjaC9Ta2V0Y2hWaWV3TW9kZWwnXHJcbmltcG9ydCBHcmFwaGljIGZyb20gJ2VzcmkvR3JhcGhpYydcclxuaW1wb3J0IEV4dGVudCBmcm9tICdlc3JpL2dlb21ldHJ5L0V4dGVudCdcclxuaW1wb3J0ICogYXMgZ2VvbUpzb24gZnJvbSAnZXNyaS9nZW9tZXRyeS9zdXBwb3J0L2pzb25VdGlscydcclxuaW1wb3J0ICogYXMgc3ltSnNvbiBmcm9tICdlc3JpL3N5bWJvbHMvc3VwcG9ydC9qc29uVXRpbHMnXHJcblxyXG5leHBvcnQgdHlwZSBUb29sID0gJ3BhbicgfCAnbGluZScgfCAncG9seWdvbicgfCAnbGFiZWwnIHwgJ3NlbGVjdCdcclxuXHJcbmludGVyZmFjZSBVbmRvRW50cnkge1xyXG4gIGFjdGlvbjogJ2FkZCcgfCAnZGVsZXRlJyB8ICdlZGl0J1xyXG4gIGdyYXBoaWNzOiBfX2VzcmkuR3JhcGhpY1tdXHJcbiAgLyoqIEZvciAnZWRpdCc6IHRoZSBncmFwaGljJ3MgcHJldmlvdXMgZ2VvbWV0cnkvc3ltYm9sL2F0dHJpYnV0ZXMsIHNvIGFcclxuICAgKiAgcmVzaGFwZSwgYSBtb3ZlIG9yIGEgbGFiZWwgcmUtd29yZCBjYW4gYmUgc3RlcHBlZCBiYWNrLiBXaXRob3V0IHRoaXMgYW5cclxuICAgKiAgVW5kbyBhZnRlciBhIHJlc2hhcGUgc2lsZW50bHkgcmVtb3ZlZCBhbiB1bnJlbGF0ZWQgb2xkZXIgZ3JhcGhpYy4gKi9cclxuICBiZWZvcmU/OiBBcnJheTx7IGdlb21ldHJ5OiBhbnksIHN5bWJvbDogYW55LCBhdHRyaWJ1dGVzOiBhbnkgfT5cclxufVxyXG5cclxuLyoqIFNuYXBzaG90IGEgZ3JhcGhpYyBzbyBhbiBpbi1wbGFjZSBjaGFuZ2UgY2FuIGJlIHVuZG9uZS4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIHNuYXBzaG90KGc6IF9fZXNyaS5HcmFwaGljKTogeyBnZW9tZXRyeTogYW55LCBzeW1ib2w6IGFueSwgYXR0cmlidXRlczogYW55IH0ge1xyXG4gIHJldHVybiB7XHJcbiAgICBnZW9tZXRyeTogZy5nZW9tZXRyeSA/IChnLmdlb21ldHJ5IGFzIGFueSkuY2xvbmUoKSA6IG51bGwsXHJcbiAgICBzeW1ib2w6IGcuc3ltYm9sID8gKGcuc3ltYm9sIGFzIGFueSkuY2xvbmUoKSA6IG51bGwsXHJcbiAgICBhdHRyaWJ1dGVzOiB7IC4uLihnLmF0dHJpYnV0ZXMgfHwge30pIH0sXHJcbiAgfVxyXG59XHJcblxyXG5leHBvcnQgaW50ZXJmYWNlIFNrZXRjaFN0YXRlIHtcclxuICBsYXllcjogR3JhcGhpY3NMYXllclxyXG4gIHVuZG9TdGFjazogVW5kb0VudHJ5W11cclxufVxyXG5cclxuY29uc3QgcmVnaXN0cnkgPSBuZXcgTWFwPHN0cmluZywgU2tldGNoU3RhdGU+KClcclxuXHJcbi8qKiBUaGUgcmVnaXN0cnkgaXMgbW9kdWxlIHNjb3BlOiBpdCBvdXRsaXZlcyB1bm1vdW50LCBwYW5lbCBjbG9zZSBhbmQgcGFnZVxyXG4gKiAgbmF2aWdhdGlvbiwgc28gYW4gdW5jYXBwZWQgc3RhY2sgcmV0YWlucyBldmVyeSBHcmFwaGljIGV2ZXIgZHJhd24gZm9yIHRoZVxyXG4gKiAgbGlmZSBvZiB0aGUgdGFiLiBEZWVwIGVub3VnaCBmb3IgYW55IHJlYWwgYnJpZWZpbmcsIGJvdW5kZWQgZm9yIHRoZSByZXN0LiAqL1xyXG5jb25zdCBVTkRPX01BWCA9IDYwXHJcbmV4cG9ydCBmdW5jdGlvbiBwdXNoVW5kbyhzdGF0ZTogU2tldGNoU3RhdGUsIGVudHJ5OiBVbmRvRW50cnkpOiB2b2lkIHtcclxuICBzdGF0ZS51bmRvU3RhY2sucHVzaChlbnRyeSlcclxuICBpZiAoc3RhdGUudW5kb1N0YWNrLmxlbmd0aCA+IFVORE9fTUFYKSBzdGF0ZS51bmRvU3RhY2suc3BsaWNlKDAsIHN0YXRlLnVuZG9TdGFjay5sZW5ndGggLSBVTkRPX01BWClcclxufVxyXG5cclxuLyoqIEdldCAob3IgY3JlYXRlKSB0aGUgcGVyc2lzdGVudCBza2V0Y2ggc3RhdGUgZm9yIGEgbWFwIHZpZXcuIFJlLWFkZHMgdGhlXHJcbiAqICBsYXllciB0byB0aGUgY3VycmVudCBtYXAgaWYgdGhlIG1hcCBvYmplY3QgY2hhbmdlZCBzaW5jZSBsYXN0IG1vdW50LiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gZ2V0U2tldGNoU3RhdGUoa2V5OiBzdHJpbmcsIHZpZXc6IF9fZXNyaS5NYXBWaWV3KTogU2tldGNoU3RhdGUge1xyXG4gIGxldCBzdCA9IHJlZ2lzdHJ5LmdldChrZXkpXHJcbiAgaWYgKCFzdCkge1xyXG4gICAgc3QgPSB7IGxheWVyOiBuZXcgR3JhcGhpY3NMYXllcih7IGxpc3RNb2RlOiAnaGlkZScsIHRpdGxlOiAnUHJlc2VudGF0aW9uIFNrZXRjaCcgfSksIHVuZG9TdGFjazogW10gfVxyXG4gICAgcmVnaXN0cnkuc2V0KGtleSwgc3QpXHJcbiAgfVxyXG4gIGNvbnN0IG1hcCA9IHZpZXcubWFwIGFzIF9fZXNyaS5NYXBcclxuICBpZiAobWFwICYmICFtYXAubGF5ZXJzLmluY2x1ZGVzKHN0LmxheWVyKSkgbWFwLmFkZChzdC5sYXllcilcclxuICByZXR1cm4gc3RcclxufVxyXG5cclxuZXhwb3J0IGNvbnN0IGhleFRvUmdiID0gKGhleDogc3RyaW5nKTogbnVtYmVyW10gPT4ge1xyXG4gIGNvbnN0IG0gPSAvXiM/KFswLTlhLWZdezZ9KSQvaS5leGVjKGhleClcclxuICBpZiAoIW0pIHJldHVybiBbMjM2LCAzNSwgNDFdXHJcbiAgY29uc3QgbiA9IHBhcnNlSW50KG1bMV0sIDE2KVxyXG4gIHJldHVybiBbKG4gPj4gMTYpICYgMjU1LCAobiA+PiA4KSAmIDI1NSwgbiAmIDI1NV1cclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGFwcGx5U3ltYm9scyhzdm06IFNrZXRjaFZpZXdNb2RlbCwgY29sb3JIZXg6IHN0cmluZywgd2lkdGg6IG51bWJlcik6IHZvaWQge1xyXG4gIGNvbnN0IHJnYiA9IGhleFRvUmdiKGNvbG9ySGV4KVxyXG4gIHN2bS5wb2x5bGluZVN5bWJvbCA9IHsgdHlwZTogJ3NpbXBsZS1saW5lJywgY29sb3I6IHJnYi5jb25jYXQoWzFdKSwgd2lkdGggfSBhcyBhbnlcclxuICBzdm0ucG9seWdvblN5bWJvbCA9IHtcclxuICAgIHR5cGU6ICdzaW1wbGUtZmlsbCcsIGNvbG9yOiByZ2IuY29uY2F0KFswLjE4XSksXHJcbiAgICBvdXRsaW5lOiB7IGNvbG9yOiByZ2IuY29uY2F0KFsxXSksIHdpZHRoIH0sXHJcbiAgfSBhcyBhbnlcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIG1ha2VUZXh0U3ltYm9sKHRleHQ6IHN0cmluZywgY29sb3JIZXg6IHN0cmluZywgc2l6ZTogbnVtYmVyKTogYW55IHtcclxuICByZXR1cm4ge1xyXG4gICAgdHlwZTogJ3RleHQnLCB0ZXh0LCBjb2xvcjogaGV4VG9SZ2IoY29sb3JIZXgpLmNvbmNhdChbMV0pLFxyXG4gICAgaGFsb0NvbG9yOiBbMjU1LCAyNTUsIDI1NSwgMC45NV0sIGhhbG9TaXplOiAxLjUsXHJcbiAgICBmb250OiB7IHNpemUsIHdlaWdodDogJ2JvbGQnLCBmYW1pbHk6ICdzYW5zLXNlcmlmJyB9LFxyXG4gICAgdmVydGljYWxBbGlnbm1lbnQ6ICdtaWRkbGUnLCBob3Jpem9udGFsQWxpZ25tZW50OiAnY2VudGVyJyxcclxuICB9XHJcbn1cclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgQ3JlYXRlU2tldGNoT3B0cyB7XHJcbiAgdmlldzogX19lc3JpLk1hcFZpZXdcclxuICBzdGF0ZTogU2tldGNoU3RhdGVcclxuICBnZXRUb29sOiAoKSA9PiBUb29sXHJcbiAgZ2V0Q29sb3I6ICgpID0+IHN0cmluZ1xyXG4gIGdldFdpZHRoOiAoKSA9PiBudW1iZXJcclxuICAvKiogc2hvdy9oaWRlIHRoZSBvbi1tYXAgRmluaXNoIGJ1dHRvbiB3aGlsZSBhIGxpbmUvcG9seWdvbiBpcyBpbiBwcm9ncmVzcyAqL1xyXG4gIG9uRHJhd2luZ0NoYW5nZTogKGRyYXdpbmc6IGJvb2xlYW4pID0+IHZvaWRcclxufVxyXG5cclxuLyoqIENyZWF0ZSB0aGUgcGVyLW1vdW50IFNrZXRjaFZpZXdNb2RlbCB3aXJlZCB0byB0aGUgcGVyc2lzdGVudCBsYXllci4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVNrZXRjaChvcHRzOiBDcmVhdGVTa2V0Y2hPcHRzKTogU2tldGNoVmlld01vZGVsIHtcclxuICBjb25zdCBzdm0gPSBuZXcgU2tldGNoVmlld01vZGVsKHtcclxuICAgIHZpZXc6IG9wdHMudmlldyxcclxuICAgIGxheWVyOiBvcHRzLnN0YXRlLmxheWVyLFxyXG4gICAgZGVmYXVsdFVwZGF0ZU9wdGlvbnM6IHsgdG9vbDogJ3Jlc2hhcGUnLCB0b2dnbGVUb29sT25DbGljazogdHJ1ZSB9LFxyXG4gIH0gYXMgYW55KVxyXG4gIGFwcGx5U3ltYm9scyhzdm0sIG9wdHMuZ2V0Q29sb3IoKSwgb3B0cy5nZXRXaWR0aCgpKVxyXG4gIHN2bS5vbignY3JlYXRlJywgKGV2dDogYW55KSA9PiB7XHJcbiAgICAvLyBGaW5pc2ggYnV0dG9uOiBkb3VibGUtdGFwLXRvLWNvbXBsZXRlIGlzIGZpZGRseSBvbiBwaG9uZXMvdG91Y2ggVFZzIOKAlFxyXG4gICAgLy8gc2hvdyBhbiBleHBsaWNpdCBjb21taXQgYnV0dG9uIHdoaWxlIGEgbGluZS9wb2x5Z29uIGlzIGluIHByb2dyZXNzXHJcbiAgICBpZiAoZXZ0LnN0YXRlID09PSAnc3RhcnQnIHx8IGV2dC5zdGF0ZSA9PT0gJ2FjdGl2ZScpIG9wdHMub25EcmF3aW5nQ2hhbmdlKHRydWUpXHJcbiAgICBpZiAoZXZ0LnN0YXRlID09PSAnY2FuY2VsJykgb3B0cy5vbkRyYXdpbmdDaGFuZ2UoZmFsc2UpXHJcbiAgICBpZiAoZXZ0LnN0YXRlID09PSAnY29tcGxldGUnKSB7XHJcbiAgICAgIG9wdHMub25EcmF3aW5nQ2hhbmdlKGZhbHNlKVxyXG4gICAgICBpZiAoZXZ0LmdyYXBoaWMpIHtcclxuICAgICAgICBldnQuZ3JhcGhpYy5hdHRyaWJ1dGVzID0geyB3cmlfa2luZDogZXZ0LmdyYXBoaWMuZ2VvbWV0cnkudHlwZSA9PT0gJ3BvbHlnb24nID8gJ3BvbHlnb24nIDogJ3BvbHlsaW5lJyB9XHJcbiAgICAgICAgcHVzaFVuZG8ob3B0cy5zdGF0ZSwgeyBhY3Rpb246ICdhZGQnLCBncmFwaGljczogW2V2dC5ncmFwaGljXSB9KVxyXG4gICAgICB9XHJcbiAgICAgIC8vIFJlLWFybSB0aGUgc2FtZSB0b29sIHNvIHJlcGVhdGVkIGRyYXdpbmcgZG9lc24ndCBuZWVkIGEgcmUtdGFwXHJcbiAgICAgIGNvbnN0IHQgPSBvcHRzLmdldFRvb2woKVxyXG4gICAgICBhcHBseVN5bWJvbHMoc3ZtLCBvcHRzLmdldENvbG9yKCksIG9wdHMuZ2V0V2lkdGgoKSlcclxuICAgICAgaWYgKHQgPT09ICdsaW5lJykgc3ZtLmNyZWF0ZSgncG9seWxpbmUnKVxyXG4gICAgICBpZiAodCA9PT0gJ3BvbHlnb24nKSBzdm0uY3JlYXRlKCdwb2x5Z29uJylcclxuICAgIH1cclxuICB9KVxyXG4gIHN2bS5vbignZGVsZXRlJywgKGV2dDogYW55KSA9PiB7XHJcbiAgICBwdXNoVW5kbyhvcHRzLnN0YXRlLCB7IGFjdGlvbjogJ2RlbGV0ZScsIGdyYXBoaWNzOiBldnQuZ3JhcGhpY3Muc2xpY2UoKSB9KVxyXG4gIH0pXHJcbiAgLy8gUmVzaGFwZSAvIG1vdmUgdmlhIHRoZSBTZWxlY3QgdG9vbC4gU25hcHNob3Qgb24gc3RhcnQsIGNvbW1pdCBvbmUgJ2VkaXQnXHJcbiAgLy8gZW50cnkgb24gY29tcGxldGUuIFdpdGhvdXQgdGhpcywgVW5kbyBhZnRlciBhIHJlc2hhcGUgZGlkIG5vdGhpbmcgLSBvclxyXG4gIC8vIHdvcnNlLCByZW1vdmVkIGFuIHVucmVsYXRlZCBvbGRlciBncmFwaGljLlxyXG4gIGxldCBwZW5kaW5nOiBBcnJheTx7IGdlb21ldHJ5OiBhbnksIHN5bWJvbDogYW55LCBhdHRyaWJ1dGVzOiBhbnkgfT4gPSBudWxsXHJcbiAgc3ZtLm9uKCd1cGRhdGUnLCAoZXZ0OiBhbnkpID0+IHtcclxuICAgIGNvbnN0IGdzOiBfX2VzcmkuR3JhcGhpY1tdID0gZXZ0LmdyYXBoaWNzIHx8IFtdXHJcbiAgICBpZiAoZXZ0LnN0YXRlID09PSAnc3RhcnQnKSB7XHJcbiAgICAgIHBlbmRpbmcgPSBncy5tYXAoc25hcHNob3QpXHJcbiAgICAgIHJldHVyblxyXG4gICAgfVxyXG4gICAgaWYgKGV2dC5zdGF0ZSA9PT0gJ2NvbXBsZXRlJyAmJiBwZW5kaW5nKSB7XHJcbiAgICAgIGNvbnN0IG1vdmVkID0gZ3MubGVuZ3RoID09PSBwZW5kaW5nLmxlbmd0aFxyXG4gICAgICBpZiAobW92ZWQpIHB1c2hVbmRvKG9wdHMuc3RhdGUsIHsgYWN0aW9uOiAnZWRpdCcsIGdyYXBoaWNzOiBncy5zbGljZSgpLCBiZWZvcmU6IHBlbmRpbmcgfSlcclxuICAgICAgcGVuZGluZyA9IG51bGxcclxuICAgIH1cclxuICAgIGlmIChldnQuc3RhdGUgPT09ICdjYW5jZWwnKSBwZW5kaW5nID0gbnVsbFxyXG4gIH0pXHJcbiAgcmV0dXJuIHN2bVxyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gYWRkTGFiZWxHcmFwaGljKHN0YXRlOiBTa2V0Y2hTdGF0ZSwgbWFwUG9pbnQ6IF9fZXNyaS5Qb2ludCwgdGV4dDogc3RyaW5nLCBjb2xvckhleDogc3RyaW5nLCBzaXplOiBudW1iZXIpOiBfX2VzcmkuR3JhcGhpYyB7XHJcbiAgY29uc3QgZyA9IG5ldyBHcmFwaGljKHtcclxuICAgIGdlb21ldHJ5OiBtYXBQb2ludCxcclxuICAgIHN5bWJvbDogbWFrZVRleHRTeW1ib2wodGV4dCwgY29sb3JIZXgsIHNpemUpLFxyXG4gICAgYXR0cmlidXRlczogeyB3cmlfa2luZDogJ2xhYmVsJywgd3JpX3RleHQ6IHRleHQgfSxcclxuICB9KVxyXG4gIHN0YXRlLmxheWVyLmFkZChnKVxyXG4gIHB1c2hVbmRvKHN0YXRlLCB7IGFjdGlvbjogJ2FkZCcsIGdyYXBoaWNzOiBbZ10gfSlcclxuICByZXR1cm4gZ1xyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gdW5kb1NrZXRjaChzdGF0ZTogU2tldGNoU3RhdGUpOiB2b2lkIHtcclxuICBjb25zdCBlbnRyeSA9IHN0YXRlLnVuZG9TdGFjay5wb3AoKVxyXG4gIGlmICghZW50cnkpIHJldHVyblxyXG4gIGlmIChlbnRyeS5hY3Rpb24gPT09ICdhZGQnKSB7IHN0YXRlLmxheWVyLnJlbW92ZU1hbnkoZW50cnkuZ3JhcGhpY3MpOyByZXR1cm4gfVxyXG4gIGlmIChlbnRyeS5hY3Rpb24gPT09ICdkZWxldGUnKSB7IHN0YXRlLmxheWVyLmFkZE1hbnkoZW50cnkuZ3JhcGhpY3MpOyByZXR1cm4gfVxyXG4gIC8vICdlZGl0JyAtIHJlc3RvcmUgZWFjaCBncmFwaGljJ3MgY2FwdHVyZWQgcHJldmlvdXMgc3RhdGUgaW4gcGxhY2VcclxuICBlbnRyeS5ncmFwaGljcy5mb3JFYWNoKChnLCBpKSA9PiB7XHJcbiAgICBjb25zdCBiID0gZW50cnkuYmVmb3JlPy5baV1cclxuICAgIGlmICghYikgcmV0dXJuXHJcbiAgICBpZiAoYi5nZW9tZXRyeSkgZy5nZW9tZXRyeSA9IGIuZ2VvbWV0cnlcclxuICAgIGlmIChiLnN5bWJvbCkgZy5zeW1ib2wgPSBiLnN5bWJvbFxyXG4gICAgZy5hdHRyaWJ1dGVzID0gYi5hdHRyaWJ1dGVzXHJcbiAgfSlcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGNsZWFyU2tldGNoKHN0YXRlOiBTa2V0Y2hTdGF0ZSk6IHZvaWQge1xyXG4gIGlmICghc3RhdGUubGF5ZXIuZ3JhcGhpY3MubGVuZ3RoKSByZXR1cm5cclxuICBwdXNoVW5kbyhzdGF0ZSwgeyBhY3Rpb246ICdkZWxldGUnLCBncmFwaGljczogc3RhdGUubGF5ZXIuZ3JhcGhpY3MudG9BcnJheSgpIH0pXHJcbiAgc3RhdGUubGF5ZXIucmVtb3ZlQWxsKClcclxufVxyXG5cclxuZXhwb3J0IGNvbnN0IFNLRVRDSF9KU09OX01BWCA9IDIwMDAwMCAgLy8gbWF0Y2hlcyBXUklfUHJlc2VudGF0aW9ucy5za2V0Y2hfanNvbiBsZW5ndGhcclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgU2VyaWFsaXplZFNrZXRjaCB7XHJcbiAgdjogMVxyXG4gIHdlYm1hcElkOiBzdHJpbmdcclxuICBtYXBLZXk6IHN0cmluZ1xyXG4gIGV4dGVudDogYW55XHJcbiAgZ3JhcGhpY3M6IEFycmF5PHsga2luZDogc3RyaW5nLCBnZW9tZXRyeTogYW55LCBzeW1ib2w6IGFueSwgdGV4dD86IHN0cmluZyB9PlxyXG59XHJcblxyXG4vKiogU2VyaWFsaXplIHRoZSBza2V0Y2ggZm9yIHRoZSBza2V0Y2hfanNvbiBmaWVsZC4gUmV0dXJucyBudWxsIChjYWxsZXIgd2FybnMpXHJcbiAqICB3aGVuIHRoZSByZXN1bHQgd291bGQgbm90IGZpdCB0aGUgZmllbGQuICovXHJcbmV4cG9ydCBmdW5jdGlvbiBzZXJpYWxpemVTa2V0Y2godmlldzogX19lc3JpLk1hcFZpZXcsIHN0YXRlOiBTa2V0Y2hTdGF0ZSwgd2VibWFwSWQ6IHN0cmluZywgbWFwS2V5OiBzdHJpbmcpOiBzdHJpbmcgfCBudWxsIHtcclxuICBjb25zdCBncmFwaGljczogU2VyaWFsaXplZFNrZXRjaFsnZ3JhcGhpY3MnXSA9IFtdXHJcbiAgc3RhdGUubGF5ZXIuZ3JhcGhpY3MuZm9yRWFjaCgoZykgPT4ge1xyXG4gICAgaWYgKCFnLmdlb21ldHJ5KSByZXR1cm5cclxuICAgIGNvbnN0IGtpbmQgPSAoZy5hdHRyaWJ1dGVzICYmIGcuYXR0cmlidXRlcy53cmlfa2luZCkgfHxcclxuICAgICAgKGcuZ2VvbWV0cnkudHlwZSA9PT0gJ3BvbHlnb24nID8gJ3BvbHlnb24nIDogZy5nZW9tZXRyeS50eXBlID09PSAncG9seWxpbmUnID8gJ3BvbHlsaW5lJyA6ICdsYWJlbCcpXHJcbiAgICBjb25zdCBpdGVtOiBhbnkgPSB7IGtpbmQsIGdlb21ldHJ5OiBnLmdlb21ldHJ5LnRvSlNPTigpLCBzeW1ib2w6IGcuc3ltYm9sID8gZy5zeW1ib2wudG9KU09OKCkgOiBudWxsIH1cclxuICAgIGlmIChraW5kID09PSAnbGFiZWwnKSBpdGVtLnRleHQgPSAoZy5hdHRyaWJ1dGVzICYmIGcuYXR0cmlidXRlcy53cmlfdGV4dCkgfHwgJydcclxuICAgIGdyYXBoaWNzLnB1c2goaXRlbSlcclxuICB9KVxyXG4gIGNvbnN0IG91dDogU2VyaWFsaXplZFNrZXRjaCA9IHtcclxuICAgIHY6IDEsIHdlYm1hcElkLCBtYXBLZXksXHJcbiAgICBleHRlbnQ6IHZpZXcuZXh0ZW50ID8gdmlldy5leHRlbnQudG9KU09OKCkgOiBudWxsLFxyXG4gICAgZ3JhcGhpY3MsXHJcbiAgfVxyXG4gIGNvbnN0IHMgPSBKU09OLnN0cmluZ2lmeShvdXQpXHJcbiAgcmV0dXJuIHMubGVuZ3RoID4gU0tFVENIX0pTT05fTUFYID8gbnVsbCA6IHNcclxufVxyXG5cclxuLyoqIFJlcGxheSBhIHNhdmVkIHNrZXRjaCBvbnRvIHRoZSBsYXllciBhbmQgcmVzdG9yZSB0aGUgY2FtZXJhLiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gcmVzdG9yZVNrZXRjaCh2aWV3OiBfX2VzcmkuTWFwVmlldywgc3RhdGU6IFNrZXRjaFN0YXRlLCBwYXJzZWQ6IFNlcmlhbGl6ZWRTa2V0Y2gpOiBfX2VzcmkuR3JhcGhpY1tdIHtcclxuICBjb25zdCBhZGRlZDogX19lc3JpLkdyYXBoaWNbXSA9IFtdXHJcbiAgOyhwYXJzZWQuZ3JhcGhpY3MgfHwgW10pLmZvckVhY2goKGl0ZW0pID0+IHtcclxuICAgIGNvbnN0IGdlb20gPSAoZ2VvbUpzb24gYXMgYW55KS5mcm9tSlNPTihpdGVtLmdlb21ldHJ5KVxyXG4gICAgY29uc3Qgc3ltID0gaXRlbS5zeW1ib2wgPyAoc3ltSnNvbiBhcyBhbnkpLmZyb21KU09OKGl0ZW0uc3ltYm9sKSA6IG51bGxcclxuICAgIGlmICghZ2VvbSkgcmV0dXJuXHJcbiAgICBjb25zdCBnID0gbmV3IEdyYXBoaWMoe1xyXG4gICAgICBnZW9tZXRyeTogZ2VvbSwgc3ltYm9sOiBzeW0sXHJcbiAgICAgIGF0dHJpYnV0ZXM6IHsgd3JpX2tpbmQ6IGl0ZW0ua2luZCwgd3JpX3RleHQ6IGl0ZW0udGV4dCB8fCAnJyB9LFxyXG4gICAgfSlcclxuICAgIHN0YXRlLmxheWVyLmFkZChnKVxyXG4gICAgYWRkZWQucHVzaChnKVxyXG4gIH0pXHJcbiAgaWYgKHBhcnNlZC5leHRlbnQpIHZpZXcuZ29UbyhFeHRlbnQuZnJvbUpTT04ocGFyc2VkLmV4dGVudCkpLmNhdGNoKCgpID0+IHt9KVxyXG4gIC8vIG9uZSBlbnRyeSBmb3IgdGhlIHdob2xlIGxvYWQsIHNvIFVuZG8gYmFja3Mgb3V0IHRoZSByZXN0b3JlIGluIG9uZSBzdGVwXHJcbiAgaWYgKGFkZGVkLmxlbmd0aCkgcHVzaFVuZG8oc3RhdGUsIHsgYWN0aW9uOiAnYWRkJywgZ3JhcGhpY3M6IGFkZGVkLnNsaWNlKCkgfSlcclxuICByZXR1cm4gYWRkZWRcclxufVxyXG5cclxuLyoqIEZlYXR1cmUgcG9wdXBzIGFyZSB1c2VmdWwgd2hpbGUgcGFubmluZyBidXQgZmlnaHQgd2l0aCBza2V0Y2ggY2xpY2tzLlxyXG4gKiAgcG9wdXBFbmFibGVkIGlzIHRoZSA0LnggQVBJOyBndWFyZCBmb3IgZnV0dXJlIFNESyBtb3Zlcy4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIHNldFBvcHVwc0VuYWJsZWQodmlldzogX19lc3JpLk1hcFZpZXcsIG9uOiBib29sZWFuKTogdm9pZCB7XHJcbiAgdHJ5IHtcclxuICAgIGlmICgncG9wdXBFbmFibGVkJyBpbiB2aWV3KSAodmlldyBhcyBhbnkpLnBvcHVwRW5hYmxlZCA9IG9uXHJcbiAgICBlbHNlIGlmICgodmlldyBhcyBhbnkpLnBvcHVwKSAodmlldyBhcyBhbnkpLnBvcHVwLmF1dG9PcGVuRW5hYmxlZCA9IG9uXHJcbiAgfSBjYXRjaCAoZSkgeyAvKiBub24tZmF0YWwgKi8gfVxyXG59XHJcbiIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9lc3JpX0dyYXBoaWNfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfZXNyaV9nZW9tZXRyeV9FeHRlbnRfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfZXNyaV9nZW9tZXRyeV9Qb2ludF9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9lc3JpX2dlb21ldHJ5X3N1cHBvcnRfanNvblV0aWxzX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2VzcmlfZ2VvbWV0cnlfc3VwcG9ydF93ZWJNZXJjYXRvclV0aWxzX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2VzcmlfaWRlbnRpdHlfSWRlbnRpdHlNYW5hZ2VyX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2VzcmlfbGF5ZXJzX0ZlYXR1cmVMYXllcl9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9lc3JpX2xheWVyc19HcmFwaGljc0xheWVyX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2Vzcmlfc3ltYm9sc19zdXBwb3J0X2pzb25VdGlsc19fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9lc3JpX3dpZGdldHNfU2tldGNoX1NrZXRjaFZpZXdNb2RlbF9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9qaW11X2NvcmVfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfX2Vtb3Rpb25fcmVhY3RfanN4X3J1bnRpbWVfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfd2lkZ2V0c19zaGFyZWRfY29kZV9tYXBfdmlld19fOyIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGV4aXN0cyAoZGV2ZWxvcG1lbnQgb25seSlcblx0aWYgKF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdID09PSB1bmRlZmluZWQpIHtcblx0XHR2YXIgZSA9IG5ldyBFcnJvcihcIkNhbm5vdCBmaW5kIG1vZHVsZSAnXCIgKyBtb2R1bGVJZCArIFwiJ1wiKTtcblx0XHRlLmNvZGUgPSAnTU9EVUxFX05PVF9GT1VORCc7XG5cdFx0dGhyb3cgZTtcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBcIlwiOyIsIi8qKlxyXG4gKiBXZWJwYWNrIHdpbGwgcmVwbGFjZSBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyB3aXRoIF9fd2VicGFja19yZXF1aXJlX18ucCB0byBzZXQgdGhlIHB1YmxpYyBwYXRoIGR5bmFtaWNhbGx5LlxyXG4gKiBUaGUgcmVhc29uIHdoeSB3ZSBjYW4ndCBzZXQgdGhlIHB1YmxpY1BhdGggaW4gd2VicGFjayBjb25maWcgaXM6IHdlIGNoYW5nZSB0aGUgcHVibGljUGF0aCB3aGVuIGRvd25sb2FkLlxyXG4gKiAqL1xyXG5fX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHdpbmRvdy5qaW11Q29uZmlnLmJhc2VVcmxcclxuIiwiLyoqXHJcbiAqIFByZXNlbnRhdGlvbiBNb2RlIHdpZGdldCDigJQgcnVudGltZS5cclxuICpcclxuICogTGl2ZS1icmllZmluZyBtYXJrdXAgb24gdGhlIHZpZXdlciBtYXAgKHRvdWNoLWZpcnN0OiBUViAvIHBob25lKTpcclxuICogbGluZXMsIHBvbHlnb25zLCB0ZXh0IGxhYmVscyB2aWEgU2tldGNoVmlld01vZGVsIG9uIGEgY2xpZW50LXNpZGVcclxuICogR3JhcGhpY3NMYXllciAobmV2ZXIgd3JpdHRlbiB0byB0aGUgd2VibWFwKSwgb25lLXRhcCBzYXZlIGZvciBwb3N0ZXJpdHkg4oCUXHJcbiAqIGZ1bGwtdmlldyBzY3JlZW5zaG90IGF0dGFjaG1lbnQgKyByZS1lZGl0YWJsZSBza2V0Y2ggSlNPTiB0byB0aGVcclxuICogV1JJX1ByZXNlbnRhdGlvbnMgbGF5ZXIuIE5vIGNhcHR1cmUgZnJhbWUsIG5vIGRpbSBvdmVybGF5OiB0aGUgbWFwIHN0YXlzXHJcbiAqIHVub2JzdHJ1Y3RlZCB3aGlsZSB0YWxraW5nLiBEcmF3aW5nIHRvb2xzIHBvcnRlZCBmcm9tIHRoZSBJQ1MgMjAxIExpdmUgTWFwXHJcbiAqIChvcHMtZGFzaGJvYXJkL1YyTGl2ZU1hcC5odG1sKS5cclxuICovXHJcbmltcG9ydCB7IFJlYWN0LCBXaWRnZXRTdGF0ZSwgdHlwZSBBbGxXaWRnZXRQcm9wcyB9IGZyb20gJ2ppbXUtY29yZSdcclxuaW1wb3J0IHsgdXNlTWFwVmlldyB9IGZyb20gJ3dpZGdldHMvc2hhcmVkLWNvZGUvbWFwLXZpZXcnXHJcbmltcG9ydCBlc3JpSWQgZnJvbSAnZXNyaS9pZGVudGl0eS9JZGVudGl0eU1hbmFnZXInXHJcbmltcG9ydCB0eXBlIHsgSU1Db25maWcgfSBmcm9tICcuLi9jb25maWcnXHJcbmltcG9ydCB7XHJcbiAgdHlwZSBUb29sLCB0eXBlIFNrZXRjaFN0YXRlLCBnZXRTa2V0Y2hTdGF0ZSwgY3JlYXRlU2tldGNoLCBhcHBseVN5bWJvbHMsXHJcbiAgbWFrZVRleHRTeW1ib2wsIGFkZExhYmVsR3JhcGhpYywgdW5kb1NrZXRjaCwgY2xlYXJTa2V0Y2gsIHNlcmlhbGl6ZVNrZXRjaCxcclxuICByZXN0b3JlU2tldGNoLCBzZXRQb3B1cHNFbmFibGVkLCBzbmFwc2hvdCwgcHVzaFVuZG8sXHJcbn0gZnJvbSAnLi9za2V0Y2gnXHJcbmltcG9ydCB7XHJcbiAgc2F2ZVByZXNlbnRhdGlvbiwgcmV0cnlBdHRhY2htZW50LCBsaXN0UHJlc2VudGF0aW9ucywgZGVsZXRlUHJlc2VudGF0aW9uLCBsb2FkU2tldGNoSnNvbixcclxuICB0eXBlIFNhdmVkUm93LFxyXG59IGZyb20gJy4vcGVyc2lzdGVuY2UnXHJcblxyXG5jb25zdCB7IHVzZVN0YXRlLCB1c2VSZWYsIHVzZUVmZmVjdCwgdXNlQ2FsbGJhY2sgfSA9IFJlYWN0XHJcblxyXG4vLyBXUkkgYnJhbmQ6IFJhcGlkcyBHcmF5IHN1cmZhY2VzLCBNYXlkYXkgQ3JpbXNvbiBhY2NlbnQgKG5vIGJsdWUpXHJcbmNvbnN0IEMgPSB7XHJcbiAgc3VyZmFjZTogJyMzQTNDM0MnLCBzdXJmYWNlQWx0OiAnIzJlMzAzMCcsIGFjY2VudDogJyNFQzIzMjknLFxyXG4gIHRleHQ6ICcjZjJmM2YzJywgZGltOiAnI2M5Y2NjYycsIGJvcmRlcjogJyM1YTVlNWUnLFxyXG59XHJcbmNvbnN0IFNXQVRDSEVTID0gWycjRUMyMzI5JywgJyNGNUM1MTgnLCAnIzIyYzU1ZScsICcjZjU5ZTBiJywgJyMxMTExMTEnLCAnI2ZmZmZmZiddXHJcblxyXG5jb25zdCBidG5CYXNlOiBhbnkgPSB7XHJcbiAgbWluSGVpZ2h0OiA0OCwgbWluV2lkdGg6IDQ4LCBwYWRkaW5nOiAnMCAxMnB4JywgZm9udFNpemU6IDE0LCBmb250V2VpZ2h0OiA2MDAsXHJcbiAgYm9yZGVyOiBgMXB4IHNvbGlkICR7Qy5ib3JkZXJ9YCwgYm9yZGVyUmFkaXVzOiA4LCBiYWNrZ3JvdW5kOiBDLnN1cmZhY2VBbHQsXHJcbiAgY29sb3I6IEMudGV4dCwgY3Vyc29yOiAncG9pbnRlcicsIHRvdWNoQWN0aW9uOiAnbWFuaXB1bGF0aW9uJyxcclxufVxyXG5jb25zdCB0b29sQnRuID0gKGFjdGl2ZTogYm9vbGVhbik6IGFueSA9PiAoe1xyXG4gIC4uLmJ0bkJhc2UsIGZsZXg6IDEsXHJcbiAgb3V0bGluZTogYWN0aXZlID8gYDNweCBzb2xpZCAke0MuYWNjZW50fWAgOiAnbm9uZScsIG91dGxpbmVPZmZzZXQ6IC0yLFxyXG4gIGJhY2tncm91bmQ6IGFjdGl2ZSA/ICcjNGE0NDE1JyBhcyBhbnkgOiBDLnN1cmZhY2VBbHQsXHJcbn0pXHJcbmNvbnN0IGlucHV0U3R5bGU6IGFueSA9IHtcclxuICBtaW5IZWlnaHQ6IDQ0LCBmb250U2l6ZTogMTQsIHBhZGRpbmc6ICcwIDEwcHgnLCBib3JkZXJSYWRpdXM6IDYsXHJcbiAgYm9yZGVyOiBgMXB4IHNvbGlkICR7Qy5ib3JkZXJ9YCwgYmFja2dyb3VuZDogJyMyNDI2MjYnLCBjb2xvcjogQy50ZXh0LCB3aWR0aDogJzEwMCUnLFxyXG59XHJcblxyXG5mdW5jdGlvbiB3aXRoRGVhZGxpbmU8VD4ocDogUHJvbWlzZTxUPiwgbXM6IG51bWJlciwgbGFiZWw6IHN0cmluZyk6IFByb21pc2U8VD4ge1xyXG4gIGxldCB0OiBhbnlcclxuICBjb25zdCB0aW1lciA9IG5ldyBQcm9taXNlPFQ+KChfLCByZWopID0+IHtcclxuICAgIHQgPSBzZXRUaW1lb3V0KCgpID0+IHJlaihuZXcgRXJyb3IoYCR7bGFiZWx9IHRpbWVkIG91dCBhZnRlciAke21zIC8gMTAwMH1zYCkpLCBtcylcclxuICB9KVxyXG4gIHJldHVybiBQcm9taXNlLnJhY2UoW3AsIHRpbWVyXSkuZmluYWxseSgoKSA9PiBjbGVhclRpbWVvdXQodCkpIGFzIFByb21pc2U8VD5cclxufVxyXG5cclxuaW50ZXJmYWNlIExhYmVsQm94U3RhdGUgeyB4OiBudW1iZXIsIHk6IG51bWJlciwgdGV4dDogc3RyaW5nLCB0YXJnZXQ6IF9fZXNyaS5HcmFwaGljIHwgbnVsbCB9XHJcblxyXG5jb25zdCBXaWRnZXQgPSAocHJvcHM6IEFsbFdpZGdldFByb3BzPElNQ29uZmlnPikgPT4ge1xyXG4gIGNvbnN0IGNmZyA9IHByb3BzLmNvbmZpZ1xyXG4gIC8vIHNoYXJlZCBtYXAgYmluZGluZyDigJQgd2FybnMgd2hlbiB1c2VNYXBXaWRnZXRJZHMgbmFtZXMgYSBtYXAgdGhhdCBpcyBub3Qgb24gdGhpcyBwYWdlXHJcbiAgY29uc3QgeyBqbXYsIGJpbmRpbmc6IG1hcEJpbmRpbmcsIHdhcm5pbmc6IG1hcFdhcm5pbmcgfSA9IHVzZU1hcFZpZXcocHJvcHMpXHJcbiAgY29uc3QgW3Rvb2wsIHNldFRvb2xTdGF0ZV0gPSB1c2VTdGF0ZTxUb29sPigncGFuJylcclxuICBjb25zdCBbY29sb3IsIHNldENvbG9yXSA9IHVzZVN0YXRlKCcjRUMyMzI5JylcclxuICBjb25zdCBbd2lkdGgsIHNldFdpZHRoXSA9IHVzZVN0YXRlKDMpXHJcbiAgY29uc3QgW3RleHRTaXplLCBzZXRUZXh0U2l6ZV0gPSB1c2VTdGF0ZSgxNClcclxuICBjb25zdCBbZHJhd2luZywgc2V0RHJhd2luZ10gPSB1c2VTdGF0ZShmYWxzZSlcclxuICBjb25zdCBbc3RhdHVzLCBzZXRTdGF0dXNdID0gdXNlU3RhdGU8eyBtc2c6IHN0cmluZywgdHlwZTogJ2luZm8nIHwgJ29rJyB8ICd3YXJuJyB8ICdlcnInIH0+KHsgbXNnOiAnJywgdHlwZTogJ2luZm8nIH0pXHJcbiAgY29uc3QgW3RpdGxlLCBzZXRUaXRsZV0gPSB1c2VTdGF0ZSgnJylcclxuICBjb25zdCBbYXV0aG9yLCBzZXRBdXRob3JdID0gdXNlU3RhdGUoJycpXHJcbiAgY29uc3QgW3Byb2plY3QsIHNldFByb2plY3RdID0gdXNlU3RhdGUoJycpXHJcbiAgY29uc3QgW3NhdmluZywgc2V0U2F2aW5nXSA9IHVzZVN0YXRlKGZhbHNlKVxyXG4gIGNvbnN0IFtmYWlsZWRTaG90LCBzZXRGYWlsZWRTaG90XSA9IHVzZVN0YXRlPHsgb2lkOiBudW1iZXIsIGRhdGFVcmw6IHN0cmluZyB8IG51bGwgfSB8IG51bGw+KG51bGwpXHJcbiAgY29uc3QgW3Jvd3MsIHNldFJvd3NdID0gdXNlU3RhdGU8U2F2ZWRSb3dbXT4obnVsbClcclxuICBjb25zdCBbbGlzdE9wZW4sIHNldExpc3RPcGVuXSA9IHVzZVN0YXRlKGZhbHNlKVxyXG4gIGNvbnN0IFtsaXN0TG9hZGluZywgc2V0TGlzdExvYWRpbmddID0gdXNlU3RhdGUoZmFsc2UpXHJcbiAgY29uc3QgW2NvbmZpcm0sIHNldENvbmZpcm1dID0gdXNlU3RhdGU8eyBtc2c6IHN0cmluZywgeWVzOiBzdHJpbmcsIGZuOiAoKSA9PiB2b2lkIH0gfCBudWxsPihudWxsKVxyXG4gIC8vIFRoZSBncmFwaGljcyBhbmQgdGhlIHVuZG8gc3RhY2sgbGl2ZSBpbiBhIG1vZHVsZS1zY29wZSByZWdpc3RyeSwgbm90IGluXHJcbiAgLy8gUmVhY3Qgc3RhdGUsIHNvIG5vdGhpbmcgcmUtcmVuZGVycyB3aGVuIHRoZXkgY2hhbmdlLiBCdW1wIHRoaXMgd2hlbmV2ZXJcclxuICAvLyB0aGV5IGRvLCBzbyBVbmRvL0RlbGV0ZS9DbGVhciBjYW4gYmUgaG9uZXN0bHkgZW5hYmxlZCBvciBkaXNhYmxlZC5cclxuICBjb25zdCBbcmV2aXNpb24sIHNldFJldmlzaW9uXSA9IHVzZVN0YXRlKDApXHJcblxyXG4gIC8vIEV2ZW50IGhhbmRsZXJzIChTVk0gY2FsbGJhY2tzLCBET00gbGFiZWwgYm94KSBtdXN0IHNlZSBDVVJSRU5UIHZhbHVlcyDigJRcclxuICAvLyBSZWFjdCBzdGF0ZSBzbmFwc2hvdHMgZ28gc3RhbGUgaW5zaWRlIHRoZW0uXHJcbiAgY29uc3QgdG9vbFJlZiA9IHVzZVJlZjxUb29sPigncGFuJylcclxuICBjb25zdCBjb2xvclJlZiA9IHVzZVJlZihjb2xvcilcclxuICBjb25zdCB3aWR0aFJlZiA9IHVzZVJlZih3aWR0aClcclxuICBjb25zdCB0ZXh0U2l6ZVJlZiA9IHVzZVJlZih0ZXh0U2l6ZSlcclxuICBjb2xvclJlZi5jdXJyZW50ID0gY29sb3I7IHdpZHRoUmVmLmN1cnJlbnQgPSB3aWR0aDsgdGV4dFNpemVSZWYuY3VycmVudCA9IHRleHRTaXplXHJcbiAgY29uc3QgdGl0bGVSZWYgPSB1c2VSZWYodGl0bGUpXHJcbiAgdGl0bGVSZWYuY3VycmVudCA9IHRpdGxlXHJcblxyXG4gIGNvbnN0IHN2bVJlZiA9IHVzZVJlZjxfX2VzcmkuU2tldGNoVmlld01vZGVsPihudWxsKVxyXG4gIGNvbnN0IHN0YXRlUmVmID0gdXNlUmVmPFNrZXRjaFN0YXRlPihudWxsKVxyXG4gIGNvbnN0IHZpZXdSZWYgPSB1c2VSZWY8X19lc3JpLk1hcFZpZXc+KG51bGwpXHJcbiAgY29uc3QgY2xpY2tIYW5kbGVSZWYgPSB1c2VSZWY8X19lc3JpLkhhbmRsZT4obnVsbClcclxuICBjb25zdCBmaW5pc2hCdG5SZWYgPSB1c2VSZWY8SFRNTEJ1dHRvbkVsZW1lbnQ+KG51bGwpXHJcbiAgY29uc3QgbGFiZWxCb3hSZWYgPSB1c2VSZWY8SFRNTERpdkVsZW1lbnQ+KG51bGwpXHJcbiAgY29uc3QgbGFiZWxTdGF0ZVJlZiA9IHVzZVJlZjxMYWJlbEJveFN0YXRlPihudWxsKVxyXG5cclxuICBjb25zdCBzdGF0dXNSZWYgPSB1c2VSZWYoJycpXHJcbiAgY29uc3Qgc2F5ID0gKG1zZzogc3RyaW5nLCB0eXBlOiAnaW5mbycgfCAnb2snIHwgJ3dhcm4nIHwgJ2VycicgPSAnaW5mbycpID0+IHtcclxuICAgIHN0YXR1c1JlZi5jdXJyZW50ID0gbXNnXHJcbiAgICBzZXRTdGF0dXMoeyBtc2csIHR5cGUgfSlcclxuICB9XHJcblxyXG4gIGNvbnN0IHdlYm1hcElkID0gKCk6IHN0cmluZyA9PiB7XHJcbiAgICB0cnkgeyByZXR1cm4gKCh2aWV3UmVmLmN1cnJlbnQ/Lm1hcCBhcyBhbnkpPy5wb3J0YWxJdGVtPy5pZCkgfHwgJycgfSBjYXRjaCAoZSkgeyByZXR1cm4gJycgfVxyXG4gIH1cclxuXHJcbiAgLy8gLS0tLSBvbi1tYXAgZmxvYXRlcnMgKHBsYWluIERPTTogdGhlIGZpbmlzaCBidXR0b24gbGl2ZXMgaW4gdmlldy51aSxcclxuICAvLyB0aGUgbGFiZWwgYm94IGlzIGFic29sdXRlbHkgcG9zaXRpb25lZCBpbnNpZGUgdGhlIHZpZXcgY29udGFpbmVyKSAtLS0tXHJcbiAgY29uc3QgaGlkZUxhYmVsQm94ID0gdXNlQ2FsbGJhY2soKCkgPT4ge1xyXG4gICAgaWYgKGxhYmVsQm94UmVmLmN1cnJlbnQpIGxhYmVsQm94UmVmLmN1cnJlbnQuc3R5bGUuZGlzcGxheSA9ICdub25lJ1xyXG4gICAgbGFiZWxTdGF0ZVJlZi5jdXJyZW50ID0gbnVsbFxyXG4gIH0sIFtdKVxyXG5cclxuICBjb25zdCBjb21taXRMYWJlbCA9IHVzZUNhbGxiYWNrKCgpID0+IHtcclxuICAgIGNvbnN0IGxzID0gbGFiZWxTdGF0ZVJlZi5jdXJyZW50XHJcbiAgICBjb25zdCBpbnB1dCA9IGxhYmVsQm94UmVmLmN1cnJlbnQ/LnF1ZXJ5U2VsZWN0b3IoJ2lucHV0JykgYXMgSFRNTElucHV0RWxlbWVudFxyXG4gICAgY29uc3QgdGV4dCA9IChpbnB1dD8udmFsdWUgfHwgJycpLnRyaW0oKVxyXG4gICAgaWYgKCFscyB8fCAhdGV4dCkgeyBoaWRlTGFiZWxCb3goKTsgcmV0dXJuIH1cclxuICAgIGlmIChscy50YXJnZXQpIHtcclxuICAgICAgLy8gcmVjb3JkIHRoZSBwcmUtZWRpdCBzdGF0ZSwgb3IgcmUtd29yZGluZyBhIGxhYmVsIGlzIG5vdCB1bmRvYWJsZVxyXG4gICAgICBpZiAoc3RhdGVSZWYuY3VycmVudCkge1xyXG4gICAgICAgIHB1c2hVbmRvKHN0YXRlUmVmLmN1cnJlbnQsIHtcclxuICAgICAgICAgIGFjdGlvbjogJ2VkaXQnLCBncmFwaGljczogW2xzLnRhcmdldF0sIGJlZm9yZTogW3NuYXBzaG90KGxzLnRhcmdldCldLFxyXG4gICAgICAgIH0pXHJcbiAgICAgIH1cclxuICAgICAgbHMudGFyZ2V0LnN5bWJvbCA9IG1ha2VUZXh0U3ltYm9sKHRleHQsIGNvbG9yUmVmLmN1cnJlbnQsIHRleHRTaXplUmVmLmN1cnJlbnQpIGFzIGFueVxyXG4gICAgICBscy50YXJnZXQuYXR0cmlidXRlcyA9IHsgd3JpX2tpbmQ6ICdsYWJlbCcsIHdyaV90ZXh0OiB0ZXh0IH1cclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIGNvbnN0IHB0ID0gKGxzIGFzIGFueSkubWFwUG9pbnRcclxuICAgICAgaWYgKHB0KSBhZGRMYWJlbEdyYXBoaWMoc3RhdGVSZWYuY3VycmVudCwgcHQsIHRleHQsIGNvbG9yUmVmLmN1cnJlbnQsIHRleHRTaXplUmVmLmN1cnJlbnQpXHJcbiAgICB9XHJcbiAgICBoaWRlTGFiZWxCb3goKVxyXG4gIH0sIFtoaWRlTGFiZWxCb3hdKVxyXG5cclxuICBjb25zdCBkZWxldGVMYWJlbEZyb21Cb3ggPSB1c2VDYWxsYmFjaygoKSA9PiB7XHJcbiAgICBjb25zdCBscyA9IGxhYmVsU3RhdGVSZWYuY3VycmVudFxyXG4gICAgaWYgKGxzPy50YXJnZXQgJiYgc3RhdGVSZWYuY3VycmVudCkge1xyXG4gICAgICBwdXNoVW5kbyhzdGF0ZVJlZi5jdXJyZW50LCB7IGFjdGlvbjogJ2RlbGV0ZScsIGdyYXBoaWNzOiBbbHMudGFyZ2V0XSB9KVxyXG4gICAgICBzdGF0ZVJlZi5jdXJyZW50LmxheWVyLnJlbW92ZShscy50YXJnZXQpXHJcbiAgICB9XHJcbiAgICBoaWRlTGFiZWxCb3goKVxyXG4gIH0sIFtoaWRlTGFiZWxCb3hdKVxyXG5cclxuICBjb25zdCBzaG93TGFiZWxCb3ggPSB1c2VDYWxsYmFjaygoeDogbnVtYmVyLCB5OiBudW1iZXIsIHRleHQ6IHN0cmluZywgdGFyZ2V0OiBfX2VzcmkuR3JhcGhpYyB8IG51bGwsIG1hcFBvaW50PzogX19lc3JpLlBvaW50KSA9PiB7XHJcbiAgICBjb25zdCBib3ggPSBsYWJlbEJveFJlZi5jdXJyZW50XHJcbiAgICBjb25zdCB2aWV3ID0gdmlld1JlZi5jdXJyZW50XHJcbiAgICBpZiAoIWJveCB8fCAhdmlldykgcmV0dXJuXHJcbiAgICBsYWJlbFN0YXRlUmVmLmN1cnJlbnQgPSB7IHgsIHksIHRleHQsIHRhcmdldCB9XHJcbiAgICA7KGxhYmVsU3RhdGVSZWYuY3VycmVudCBhcyBhbnkpLm1hcFBvaW50ID0gbWFwUG9pbnQgfHwgbnVsbFxyXG4gICAgY29uc3QgaW5wdXQgPSBib3gucXVlcnlTZWxlY3RvcignaW5wdXQnKSBhcyBIVE1MSW5wdXRFbGVtZW50XHJcbiAgICBpbnB1dC52YWx1ZSA9IHRleHQgfHwgJydcclxuICAgIGNvbnN0IGRlbEJ0biA9IGJveC5xdWVyeVNlbGVjdG9yKCdbZGF0YS1yb2xlPVwiZGVsXCJdJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnRcclxuICAgIGRlbEJ0bi5zdHlsZS5kaXNwbGF5ID0gdGFyZ2V0ID8gJycgOiAnbm9uZSdcclxuICAgIGJveC5zdHlsZS5kaXNwbGF5ID0gJ2ZsZXgnXHJcbiAgICBjb25zdCB3ID0gdmlldy5jb250YWluZXIuY2xpZW50V2lkdGhcclxuICAgIGNvbnN0IGggPSB2aWV3LmNvbnRhaW5lci5jbGllbnRIZWlnaHRcclxuICAgIGJveC5zdHlsZS5sZWZ0ID0gTWF0aC5taW4oTWF0aC5tYXgoeCwgOCksIE1hdGgubWF4KDgsIHcgLSAzMjApKSArICdweCdcclxuICAgIGJveC5zdHlsZS50b3AgPSBNYXRoLm1pbihNYXRoLm1heCh5ICsgMTAsIDgpLCBNYXRoLm1heCg4LCBoIC0gNzApKSArICdweCdcclxuICAgIHNldFRpbWVvdXQoKCkgPT4gaW5wdXQuZm9jdXMoKSwgNTApXHJcbiAgfSwgW10pXHJcblxyXG4gIC8vIC0tLS0gbWFwIHdpcmluZyAtLS0tXHJcbiAgLy9cclxuICAvLyBUaGUgdGVhcmRvd24gYmVsb3cgdXNlZCB0byBsaXZlIG9ubHkgaW4gdGhpcyBlZmZlY3QncyBjbGVhbnVwLCBvbiB0aGVcclxuICAvLyBhc3N1bXB0aW9uIHRoYXQgRXhCIHVubW91bnRzIGEgd2lkZ2V0IHdoZW4gaXRzIHBhbmVsIGNsb3Nlcy4gSXQgZG9lcyBub3Q6XHJcbiAgLy8gdGhlIFdpZGdldCBDb250cm9sbGVyIHJlbmRlcnMgaG9zdGVkIHdpZGdldHMgd2l0aCBga2VlcE1vdW50OiB0cnVlYCwgc29cclxuICAvLyBjbG9zaW5nIHRoZSBwYW5lbCBvbmx5IGhpZGVzIGl0IGFuZCBmbGlwcyBwcm9wcy5zdGF0ZSB0byBDTE9TRUQuIFRoZVxyXG4gIC8vIGNsZWFudXAgbmV2ZXIgcmFuLCB3aGljaCBsZWZ0IGEgbGl2ZSBTa2V0Y2hWaWV3TW9kZWwg4oCUIHBlcm1hbmVudGx5IGluc2lkZVxyXG4gIC8vIGFuIGFjdGl2ZSBjcmVhdGUoKSBvcGVyYXRpb24sIGJlY2F1c2Ugc2tldGNoLnRzIHJlLWFybXMgdGhlIHRvb2wgYWZ0ZXJcclxuICAvLyBldmVyeSBzaGFwZSDigJQgZWF0aW5nIGRyYWcgYW5kIHBpbmNoIG9uIHRoZSBtYXAuIERlc2t0b3Aga2VwdCBzY3JvbGwtd2hlZWxcclxuICAvLyB6b29tIHNvIGl0IGxvb2tlZCBoYWxmLWFsaXZlOyBvbiB0b3VjaCwgZHJhZyBhbmQgcGluY2ggYXJlIHRoZSBvbmx5XHJcbiAgLy8gbmF2aWdhdGlvbiBnZXN0dXJlcywgc28gdGhlIG1hcCB3YXMgY29tcGxldGVseSBkZWFkIHVudGlsIGEgcmVsb2FkLlxyXG4gIC8vXHJcbiAgLy8gU28gYXJtaW5nL2Rpc2FybWluZyBpcyBkcml2ZW4gYnkgd2lkZ2V0IHN0YXRlLCBhbmQgdW5tb3VudCBpcyBqdXN0IG9uZSBtb3JlXHJcbiAgLy8gd2F5IHRvIGRpc2FybS4gRXZlcnl0aGluZyBoZXJlIHdvcmtzIG9mZiByZWZzIHNvIGJvdGggcGF0aHMgY2FuIGNhbGwgaXQuXHJcbiAgY29uc3QgYXJtZWRSZWYgPSB1c2VSZWYoZmFsc2UpXHJcblxyXG4gIGNvbnN0IGRpc2FybU1hcCA9IHVzZUNhbGxiYWNrKCgpID0+IHtcclxuICAgIGlmICghYXJtZWRSZWYuY3VycmVudCkgcmV0dXJuXHJcbiAgICBhcm1lZFJlZi5jdXJyZW50ID0gZmFsc2VcclxuICAgIGNvbnN0IHZpZXcgPSB2aWV3UmVmLmN1cnJlbnRcclxuICAgIGNvbnN0IHN2bSA9IHN2bVJlZi5jdXJyZW50XHJcbiAgICAvLyBjYW5jZWwgQkVGT1JFIGRlc3Ryb3k6IGFuIGluLWZsaWdodCBjcmVhdGUoKSBrZWVwcyBpdHMgcG9pbnRlciBoYW5kbGVyc1xyXG4gICAgdHJ5IHsgc3ZtPy5jYW5jZWwoKSB9IGNhdGNoIChlKSB7fVxyXG4gICAgdHJ5IHsgc3ZtPy5kZXN0cm95KCkgfSBjYXRjaCAoZSkge31cclxuICAgIHN2bVJlZi5jdXJyZW50ID0gbnVsbFxyXG4gICAgaWYgKGNsaWNrSGFuZGxlUmVmLmN1cnJlbnQpIHtcclxuICAgICAgdHJ5IHsgY2xpY2tIYW5kbGVSZWYuY3VycmVudC5yZW1vdmUoKSB9IGNhdGNoIChlKSB7fVxyXG4gICAgICBjbGlja0hhbmRsZVJlZi5jdXJyZW50ID0gbnVsbFxyXG4gICAgfVxyXG4gICAgaWYgKHZpZXcpIHNldFBvcHVwc0VuYWJsZWQodmlldywgdHJ1ZSlcclxuICAgIHRyeSB7IGZpbmlzaEJ0blJlZi5jdXJyZW50Py5yZW1vdmUoKSB9IGNhdGNoIChlKSB7fVxyXG4gICAgdHJ5IHsgbGFiZWxCb3hSZWYuY3VycmVudD8ucmVtb3ZlKCkgfSBjYXRjaCAoZSkge31cclxuICAgIGZpbmlzaEJ0blJlZi5jdXJyZW50ID0gbnVsbFxyXG4gICAgbGFiZWxCb3hSZWYuY3VycmVudCA9IG51bGxcclxuICAgIGhpZGVMYWJlbEJveCgpXHJcbiAgICAvLyBiYWNrIHRvIFBhbiwgc28gcmUtb3BlbmluZyBuZXZlciByZXN1bWVzIGEgaGFsZi1maW5pc2hlZCBkcmF3XHJcbiAgICB0b29sUmVmLmN1cnJlbnQgPSAncGFuJ1xyXG4gICAgc2V0VG9vbFN0YXRlKCdwYW4nKVxyXG4gICAgc2V0RHJhd2luZyhmYWxzZSlcclxuICAgIHNldFJldmlzaW9uKChuKSA9PiBuICsgMSkgICAvLyBhcm1lZCBzdGF0ZSBmZWVkcyB0aGUgYnV0dG9uIGFmZm9yZGFuY2VzXHJcbiAgfSwgW2hpZGVMYWJlbEJveF0pXHJcblxyXG4gIGNvbnN0IGFybU1hcCA9IHVzZUNhbGxiYWNrKCgpID0+IHtcclxuICAgIGNvbnN0IHZpZXcgPSB2aWV3UmVmLmN1cnJlbnRcclxuICAgIGNvbnN0IHN0ID0gc3RhdGVSZWYuY3VycmVudFxyXG4gICAgaWYgKCF2aWV3IHx8ICFzdCB8fCBhcm1lZFJlZi5jdXJyZW50KSByZXR1cm5cclxuICAgIGFybWVkUmVmLmN1cnJlbnQgPSB0cnVlXHJcblxyXG4gICAgY29uc3Qgc3ZtID0gY3JlYXRlU2tldGNoKHtcclxuICAgICAgdmlldywgc3RhdGU6IHN0LFxyXG4gICAgICBnZXRUb29sOiAoKSA9PiB0b29sUmVmLmN1cnJlbnQsXHJcbiAgICAgIGdldENvbG9yOiAoKSA9PiBjb2xvclJlZi5jdXJyZW50LFxyXG4gICAgICBnZXRXaWR0aDogKCkgPT4gd2lkdGhSZWYuY3VycmVudCxcclxuICAgICAgb25EcmF3aW5nQ2hhbmdlOiAoZCkgPT4ge1xyXG4gICAgICAgIHNldERyYXdpbmcoZClcclxuICAgICAgICBpZiAoIWQpIHNldFJldmlzaW9uKChuKSA9PiBuICsgMSkgICAvLyBhIHNoYXBlIGp1c3QgbGFuZGVkIG9yIHdhcyBjYW5jZWxsZWRcclxuICAgICAgICBpZiAoZmluaXNoQnRuUmVmLmN1cnJlbnQpIGZpbmlzaEJ0blJlZi5jdXJyZW50LnN0eWxlLmRpc3BsYXkgPSBkID8gJycgOiAnbm9uZSdcclxuICAgICAgfSxcclxuICAgIH0pXHJcbiAgICBzdm1SZWYuY3VycmVudCA9IHN2bVxyXG5cclxuICAgIC8vIEZpbmlzaCBidXR0b24gKGV4cGxpY2l0IGNvbW1pdCDigJQgZG91YmxlLXRhcCBpcyB1bnJlbGlhYmxlIG9uIHRvdWNoKS5cclxuICAgIC8vIE5PVCB2aWV3LnVpOiBFeEIgc3RhY2tzIGl0cyBvd24gbWFwLXRvb2wgbGF5b3V0IG92ZXIgdGhlIHZpZXcgY29ybmVyc1xyXG4gICAgLy8gYW5kIGl0IGludGVyY2VwdHMgcG9pbnRlciBldmVudHMgdGhlcmUgKHZlcmlmaWVkIG9uIHRoZSBkZXBsb3llZCBCTlNGXHJcbiAgICAvLyB2aWV3ZXIpLiBBYnNvbHV0ZSBvdmVybGF5IGF0IGJvdHRvbS1jZW50ZXIgaW5zdGVhZCwgYWJvdmUgZXZlcnl0aGluZy5cclxuICAgIGNvbnN0IGZpbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpXHJcbiAgICBmaW4udGV4dENvbnRlbnQgPSAnRmluaXNoJ1xyXG4gICAgT2JqZWN0LmFzc2lnbihmaW4uc3R5bGUsIHtcclxuICAgICAgZGlzcGxheTogJ25vbmUnLCBwb3NpdGlvbjogJ2Fic29sdXRlJywgbGVmdDogJzUwJScsIGJvdHRvbTogJzk2cHgnLFxyXG4gICAgICB0cmFuc2Zvcm06ICd0cmFuc2xhdGVYKC01MCUpJywgekluZGV4OiAnNDAnLFxyXG4gICAgICBtaW5IZWlnaHQ6ICc1MnB4JywgbWluV2lkdGg6ICcxMTBweCcsIHBhZGRpbmc6ICcwIDIwcHgnLFxyXG4gICAgICBmb250U2l6ZTogJzE2cHgnLCBmb250V2VpZ2h0OiAnNzAwJywgY29sb3I6ICcjZmZmJywgYmFja2dyb3VuZDogQy5hY2NlbnQsXHJcbiAgICAgIGJvcmRlcjogJzJweCBzb2xpZCAjZmZmJywgYm9yZGVyUmFkaXVzOiAnMTBweCcsIGN1cnNvcjogJ3BvaW50ZXInLFxyXG4gICAgICB0b3VjaEFjdGlvbjogJ21hbmlwdWxhdGlvbicsIGJveFNoYWRvdzogJzAgMnB4IDhweCByZ2JhKDAsMCwwLC40KScsXHJcbiAgICB9KVxyXG4gICAgZmluLm9uY2xpY2sgPSAoKSA9PiB7IHRyeSB7IHN2bVJlZi5jdXJyZW50Py5jb21wbGV0ZSgpIH0gY2F0Y2ggKGUpIHt9IH1cclxuICAgIGZpbmlzaEJ0blJlZi5jdXJyZW50ID0gZmluXHJcbiAgICB2aWV3LmNvbnRhaW5lci5hcHBlbmRDaGlsZChmaW4pXHJcblxyXG4gICAgLy8gTGFiZWwgaW5wdXQgYm94LCBwb3NpdGlvbmVkIGF0IHRoZSB0YXAgcG9pbnQgaW5zaWRlIHRoZSB2aWV3IGNvbnRhaW5lclxyXG4gICAgY29uc3QgYm94ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2JylcclxuICAgIE9iamVjdC5hc3NpZ24oYm94LnN0eWxlLCB7XHJcbiAgICAgIGRpc3BsYXk6ICdub25lJywgcG9zaXRpb246ICdhYnNvbHV0ZScsIHpJbmRleDogJzMwJywgZ2FwOiAnNnB4JyxcclxuICAgICAgYWxpZ25JdGVtczogJ2NlbnRlcicsIGJhY2tncm91bmQ6IEMuc3VyZmFjZSwgYm9yZGVyOiBgMXB4IHNvbGlkICR7Qy5ib3JkZXJ9YCxcclxuICAgICAgYm9yZGVyUmFkaXVzOiAnMTBweCcsIHBhZGRpbmc6ICc4cHgnLCBib3hTaGFkb3c6ICcwIDRweCAxNnB4IHJnYmEoMCwwLDAsLjUpJyxcclxuICAgIH0pXHJcbiAgICBjb25zdCBta0J0biA9IChsYWJlbDogc3RyaW5nLCByb2xlOiBzdHJpbmcsIGJnOiBzdHJpbmcpID0+IHtcclxuICAgICAgY29uc3QgYiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpXHJcbiAgICAgIGIudGV4dENvbnRlbnQgPSBsYWJlbFxyXG4gICAgICBiLnNldEF0dHJpYnV0ZSgnZGF0YS1yb2xlJywgcm9sZSlcclxuICAgICAgT2JqZWN0LmFzc2lnbihiLnN0eWxlLCB7XHJcbiAgICAgICAgbWluSGVpZ2h0OiAnNDRweCcsIG1pbldpZHRoOiAnNTJweCcsIHBhZGRpbmc6ICcwIDEwcHgnLCBmb250U2l6ZTogJzE0cHgnLFxyXG4gICAgICAgIGZvbnRXZWlnaHQ6ICc2MDAnLCBjb2xvcjogJyNmZmYnLCBiYWNrZ3JvdW5kOiBiZywgYm9yZGVyOiBgMXB4IHNvbGlkICR7Qy5ib3JkZXJ9YCxcclxuICAgICAgICBib3JkZXJSYWRpdXM6ICc4cHgnLCBjdXJzb3I6ICdwb2ludGVyJywgdG91Y2hBY3Rpb246ICdtYW5pcHVsYXRpb24nLFxyXG4gICAgICB9KVxyXG4gICAgICByZXR1cm4gYlxyXG4gICAgfVxyXG4gICAgY29uc3QgaW5wdXQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdpbnB1dCcpXHJcbiAgICBpbnB1dC50eXBlID0gJ3RleHQnXHJcbiAgICBpbnB1dC5wbGFjZWhvbGRlciA9ICdMYWJlbCB0ZXh0J1xyXG4gICAgaW5wdXQubWF4TGVuZ3RoID0gODBcclxuICAgIE9iamVjdC5hc3NpZ24oaW5wdXQuc3R5bGUsIHtcclxuICAgICAgbWluSGVpZ2h0OiAnNDRweCcsIGZvbnRTaXplOiAnMTVweCcsIHBhZGRpbmc6ICcwIDEwcHgnLCBib3JkZXJSYWRpdXM6ICc4cHgnLFxyXG4gICAgICBib3JkZXI6IGAxcHggc29saWQgJHtDLmJvcmRlcn1gLCBiYWNrZ3JvdW5kOiAnIzI0MjYyNicsIGNvbG9yOiAnI2ZmZicsIHdpZHRoOiAnMTcwcHgnLFxyXG4gICAgfSlcclxuICAgIGlucHV0Lm9ua2V5ZG93biA9IChlKSA9PiB7IGlmIChlLmtleSA9PT0gJ0VudGVyJykgeyBlLnByZXZlbnREZWZhdWx0KCk7IGNvbW1pdExhYmVsKCkgfSB9XHJcbiAgICBjb25zdCBvayA9IG1rQnRuKCdPSycsICdvaycsIEMuYWNjZW50KVxyXG4gICAgb2sub25jbGljayA9IGNvbW1pdExhYmVsXHJcbiAgICBjb25zdCBkZWwgPSBta0J0bignRGVsZXRlJywgJ2RlbCcsICcjNmEyMDIwJylcclxuICAgIGRlbC5vbmNsaWNrID0gZGVsZXRlTGFiZWxGcm9tQm94XHJcbiAgICBjb25zdCBjYW5jZWwgPSBta0J0bignQ2FuY2VsJywgJ2NhbmNlbCcsIEMuc3VyZmFjZUFsdClcclxuICAgIGNhbmNlbC5vbmNsaWNrID0gaGlkZUxhYmVsQm94XHJcbiAgICBib3guYXBwZW5kKGlucHV0LCBvaywgZGVsLCBjYW5jZWwpXHJcbiAgICBsYWJlbEJveFJlZi5jdXJyZW50ID0gYm94XHJcbiAgICB2aWV3LmNvbnRhaW5lci5hcHBlbmRDaGlsZChib3gpXHJcbiAgICBzZXRSZXZpc2lvbigobikgPT4gbiArIDEpICAgLy8gYXJtZWQgc3RhdGUgZmVlZHMgdGhlIGJ1dHRvbiBhZmZvcmRhbmNlc1xyXG4gIH0sIFtjb21taXRMYWJlbCwgZGVsZXRlTGFiZWxGcm9tQm94LCBoaWRlTGFiZWxCb3hdKVxyXG5cclxuICAvLyBPd24gdGhlIHBlcnNpc3RlbnQgc2tldGNoIGxheWVyICsgcHJlZmlsbC4gQXJtaW5nIGlzIGhhbmRsZWQgYnkgdGhlXHJcbiAgLy8gd2lkZ2V0LXN0YXRlIGVmZmVjdCBiZWxvdywgd2hpY2ggYWxzbyBydW5zIG9uIGZpcnN0IG1vdW50LlxyXG4gIHVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICBpZiAoIWptdj8udmlldykgcmV0dXJuXHJcbiAgICBjb25zdCB2aWV3ID0gam12LnZpZXcgYXMgX19lc3JpLk1hcFZpZXdcclxuICAgIHZpZXdSZWYuY3VycmVudCA9IHZpZXdcclxuICAgIHN0YXRlUmVmLmN1cnJlbnQgPSBnZXRTa2V0Y2hTdGF0ZShqbXYuaWQsIHZpZXcpXHJcblxyXG4gICAgLy8gUHJlZmlsbCBhdXRob3IgKHNpZ25lZC1pbiB1c2VybmFtZSkgYW5kIHByb2plY3QgKGxhdGVzdCBzYXZlIGZvciBjbGllbnQpXHJcbiAgICBlc3JpSWQuZ2V0Q3JlZGVudGlhbChjZmcucG9ydGFsVXJsICsgJy9zaGFyaW5nJykudGhlbigoY3JlZDogYW55KSA9PiB7XHJcbiAgICAgIHNldEF1dGhvcigocHJldikgPT4gcHJldiB8fCBjcmVkLnVzZXJJZCB8fCAnJylcclxuICAgIH0pLmNhdGNoKCgpID0+IHt9KVxyXG4gICAgaWYgKGNmZy5zZXJ2aWNlVXJsICYmIGNmZy5jbGllbnROYW1lKSB7XHJcbiAgICAgIGxpc3RQcmVzZW50YXRpb25zKGNmZy5zZXJ2aWNlVXJsLCBjZmcucG9ydGFsVXJsLCBjZmcuY2xpZW50TmFtZSwgMSlcclxuICAgICAgICAudGhlbigocikgPT4geyBpZiAoci5sZW5ndGgpIHNldFByb2plY3QoKHByZXYpID0+IHByZXYgfHwgclswXS5wcm9qZWN0TmFtZSkgfSlcclxuICAgICAgICAuY2F0Y2goKCkgPT4ge30pXHJcbiAgICB9XHJcblxyXG4gICAgcmV0dXJuICgpID0+IHtcclxuICAgICAgLy8gVGhlIEdyYXBoaWNzTGF5ZXIgKyB1bmRvIHN0YWNrIHN0YXkgaW4gdGhlIG1vZHVsZSByZWdpc3RyeSBzbyBncmF6aW5nXHJcbiAgICAgIC8vIHRoZSBwYW5lbC1jbG9zZSBidXR0b24gbmV2ZXIgbG9zZXMgdGhlIGJyaWVmaW5nIG1hcmt1cC5cclxuICAgICAgZGlzYXJtTWFwKClcclxuICAgICAgc3RhdGVSZWYuY3VycmVudCA9IG51bGxcclxuICAgICAgdmlld1JlZi5jdXJyZW50ID0gbnVsbFxyXG4gICAgfVxyXG4gIH0sIFtqbXZdKSAgLy8gZXNsaW50LWRpc2FibGUtbGluZSByZWFjdC1ob29rcy9leGhhdXN0aXZlLWRlcHNcclxuXHJcbiAgLy8gUGFuZWwgb3Blbi9jbG9zZS4gcHJvcHMuc3RhdGUgaXMgZGVsaXZlcmVkIG9ubHkgZm9yIHdpZGdldHMgaW5zaWRlIGFcclxuICAvLyBXaWRnZXQgQ29udHJvbGxlciAoamltdS1jb3JlIHR5cGVzL3N0YXRlLmQudHMpIOKAlCB3aGljaCBpcyBldmVyeSBwbGFjZW1lbnRcclxuICAvLyBvZiB0aGlzIHdpZGdldC4gVW5kZWZpbmVkIG1lYW5zIFwibm90IGluIGEgY29udHJvbGxlclwiLCBzbyB0cmVhdCBpdCBhcyBvcGVuLlxyXG4gIHVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICBpZiAoIWptdj8udmlldykgcmV0dXJuXHJcbiAgICBjb25zdCBzdCA9IHByb3BzLnN0YXRlXHJcbiAgICBjb25zdCBjbG9zZWQgPSBzdCA9PT0gV2lkZ2V0U3RhdGUuQ2xvc2VkIHx8IHN0ID09PSBXaWRnZXRTdGF0ZS5IaWRkZW5cclxuICAgIGlmIChjbG9zZWQpIGRpc2FybU1hcCgpXHJcbiAgICBlbHNlIGFybU1hcCgpXHJcbiAgfSwgW3Byb3BzLnN0YXRlLCBqbXYsIGFybU1hcCwgZGlzYXJtTWFwXSlcclxuXHJcbiAgLy8gLS0tLSB0b29scyAtLS0tXHJcbiAgY29uc3Qgb25MYWJlbENsaWNrID0gdXNlQ2FsbGJhY2soKGV2dDogYW55KSA9PiB7XHJcbiAgICBldnQuc3RvcFByb3BhZ2F0aW9uKClcclxuICAgIHNob3dMYWJlbEJveChldnQueCwgZXZ0LnksICcnLCBudWxsLCBldnQubWFwUG9pbnQpXHJcbiAgfSwgW3Nob3dMYWJlbEJveF0pXHJcblxyXG4gIGNvbnN0IG9uU2VsZWN0Q2xpY2sgPSB1c2VDYWxsYmFjaygoZXZ0OiBhbnkpID0+IHtcclxuICAgIGV2dC5zdG9wUHJvcGFnYXRpb24oKVxyXG4gICAgY29uc3QgdmlldyA9IHZpZXdSZWYuY3VycmVudFxyXG4gICAgY29uc3Qgc3QgPSBzdGF0ZVJlZi5jdXJyZW50XHJcbiAgICBpZiAoIXZpZXcgfHwgIXN0KSByZXR1cm5cclxuICAgIHZpZXcuaGl0VGVzdChldnQsIHsgaW5jbHVkZTogc3QubGF5ZXIgfSBhcyBhbnkpLnRoZW4oKHJlczogYW55KSA9PiB7XHJcbiAgICAgIGNvbnN0IGhpdCA9IChyZXMucmVzdWx0cyB8fCBbXSkuZmlsdGVyKChyOiBhbnkpID0+IHIuZ3JhcGhpYyAmJiByLmdyYXBoaWMubGF5ZXIgPT09IHN0LmxheWVyKVswXVxyXG4gICAgICBpZiAoIWhpdCkgeyB0cnkgeyBzdm1SZWYuY3VycmVudC5jYW5jZWwoKSB9IGNhdGNoIChlKSB7fSBoaWRlTGFiZWxCb3goKTsgcmV0dXJuIH1cclxuICAgICAgY29uc3QgZyA9IGhpdC5ncmFwaGljXHJcbiAgICAgIGlmIChnLmF0dHJpYnV0ZXMgJiYgZy5hdHRyaWJ1dGVzLndyaV9raW5kID09PSAnbGFiZWwnKSB7XHJcbiAgICAgICAgY29uc3QgY3VyID0gZy5zeW1ib2wgJiYgKGcuc3ltYm9sIGFzIGFueSkuZm9udCAmJiAoZy5zeW1ib2wgYXMgYW55KS5mb250LnNpemVcclxuICAgICAgICBpZiAoY3VyKSBzZXRUZXh0U2l6ZShOdW1iZXIoY3VyKSlcclxuICAgICAgICBzaG93TGFiZWxCb3goZXZ0LngsIGV2dC55LCBnLmF0dHJpYnV0ZXMud3JpX3RleHQgfHwgJycsIGcpXHJcbiAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgc3ZtUmVmLmN1cnJlbnQudXBkYXRlKFtnXSlcclxuICAgICAgfVxyXG4gICAgfSlcclxuICB9LCBbc2hvd0xhYmVsQm94LCBoaWRlTGFiZWxCb3hdKVxyXG5cclxuICBjb25zdCBzZXRUb29sID0gKHQ6IFRvb2wpID0+IHtcclxuICAgIGNvbnN0IHZpZXcgPSB2aWV3UmVmLmN1cnJlbnRcclxuICAgIGNvbnN0IHN2bSA9IHN2bVJlZi5jdXJyZW50XHJcbiAgICBpZiAoIXZpZXcgfHwgIXN2bSkgcmV0dXJuXHJcbiAgICB0b29sUmVmLmN1cnJlbnQgPSB0XHJcbiAgICBzZXRUb29sU3RhdGUodClcclxuICAgIGhpZGVMYWJlbEJveCgpXHJcbiAgICBpZiAoY2xpY2tIYW5kbGVSZWYuY3VycmVudCkgeyBjbGlja0hhbmRsZVJlZi5jdXJyZW50LnJlbW92ZSgpOyBjbGlja0hhbmRsZVJlZi5jdXJyZW50ID0gbnVsbCB9XHJcbiAgICB0cnkgeyBzdm0uY2FuY2VsKCkgfSBjYXRjaCAoZSkge31cclxuICAgIHNldFBvcHVwc0VuYWJsZWQodmlldywgdCA9PT0gJ3BhbicpXHJcbiAgICBpZiAodCA9PT0gJ2xpbmUnKSB7IGFwcGx5U3ltYm9scyhzdm0gYXMgYW55LCBjb2xvclJlZi5jdXJyZW50LCB3aWR0aFJlZi5jdXJyZW50KTsgc3ZtLmNyZWF0ZSgncG9seWxpbmUnKSB9XHJcbiAgICBlbHNlIGlmICh0ID09PSAncG9seWdvbicpIHsgYXBwbHlTeW1ib2xzKHN2bSBhcyBhbnksIGNvbG9yUmVmLmN1cnJlbnQsIHdpZHRoUmVmLmN1cnJlbnQpOyBzdm0uY3JlYXRlKCdwb2x5Z29uJykgfVxyXG4gICAgZWxzZSBpZiAodCA9PT0gJ2xhYmVsJykgY2xpY2tIYW5kbGVSZWYuY3VycmVudCA9IHZpZXcub24oJ2NsaWNrJywgb25MYWJlbENsaWNrKVxyXG4gICAgZWxzZSBpZiAodCA9PT0gJ3NlbGVjdCcpIGNsaWNrSGFuZGxlUmVmLmN1cnJlbnQgPSB2aWV3Lm9uKCdjbGljaycsIG9uU2VsZWN0Q2xpY2spXHJcbiAgfVxyXG5cclxuICBjb25zdCBwaWNrQ29sb3IgPSAoaGV4OiBzdHJpbmcpID0+IHtcclxuICAgIHNldENvbG9yKGhleClcclxuICAgIGNvbG9yUmVmLmN1cnJlbnQgPSBoZXhcclxuICAgIGlmIChzdm1SZWYuY3VycmVudCkgYXBwbHlTeW1ib2xzKHN2bVJlZi5jdXJyZW50IGFzIGFueSwgaGV4LCB3aWR0aFJlZi5jdXJyZW50KVxyXG4gIH1cclxuICBjb25zdCBwaWNrV2lkdGggPSAodzogbnVtYmVyKSA9PiB7XHJcbiAgICBzZXRXaWR0aCh3KVxyXG4gICAgd2lkdGhSZWYuY3VycmVudCA9IHdcclxuICAgIGlmIChzdm1SZWYuY3VycmVudCkgYXBwbHlTeW1ib2xzKHN2bVJlZi5jdXJyZW50IGFzIGFueSwgY29sb3JSZWYuY3VycmVudCwgdylcclxuICB9XHJcblxyXG4gIC8vIEV2ZXJ5IG9uZSBvZiB0aGVzZSB1c2VkIHRvIHJldHVybiBzaWxlbnRseSBvbiBpdHMgZ3VhcmQsIHdoaWNoIGlzIHdoYXRcclxuICAvLyBcInRoZSBidXR0b25zIGRvIG5vdGhpbmdcIiBhY3R1YWxseSB3YXMuIFNheSBzb21ldGhpbmcgb24gZXZlcnkgcGF0aC5cclxuICBjb25zdCBkb1VuZG8gPSAoKSA9PiB7XHJcbiAgICBjb25zdCBzdCA9IHN0YXRlUmVmLmN1cnJlbnRcclxuICAgIGlmICghc3QpIHsgc2F5KCdNYXAgbm90IHJlYWR5IHlldC4nLCAnd2FybicpOyByZXR1cm4gfVxyXG4gICAgaWYgKCFzdC51bmRvU3RhY2subGVuZ3RoKSB7IHNheSgnTm90aGluZyB0byB1bmRvLicsICdpbmZvJyk7IHJldHVybiB9XHJcbiAgICB1bmRvU2tldGNoKHN0KVxyXG4gICAgc2V0UmV2aXNpb24oKG4pID0+IG4gKyAxKVxyXG4gICAgc2F5KCdVbmRvbmUuJywgJ29rJylcclxuICB9XHJcblxyXG4gIGNvbnN0IGRvRGVsZXRlID0gKCkgPT4ge1xyXG4gICAgaWYgKGxhYmVsU3RhdGVSZWYuY3VycmVudD8udGFyZ2V0KSB7IGRlbGV0ZUxhYmVsRnJvbUJveCgpOyBzZXRSZXZpc2lvbigobikgPT4gbiArIDEpOyByZXR1cm4gfVxyXG4gICAgY29uc3Qgc2VsID0gKHN2bVJlZi5jdXJyZW50IGFzIGFueSk/LnVwZGF0ZUdyYXBoaWNzPy5sZW5ndGhcclxuICAgIGlmICghc2VsKSB7IHNheSgnVGFwIGEgc2hhcGUgd2l0aCB0aGUgU2VsZWN0IHRvb2wgZmlyc3QuJywgJ2luZm8nKTsgcmV0dXJuIH1cclxuICAgIHRyeSB7IHN2bVJlZi5jdXJyZW50Py5kZWxldGUoKSB9IGNhdGNoIChlKSB7IHNheSgnQ291bGQgbm90IGRlbGV0ZSB0aGF0IHNoYXBlLicsICdlcnInKTsgcmV0dXJuIH1cclxuICAgIHNldFJldmlzaW9uKChuKSA9PiBuICsgMSlcclxuICAgIHNheSgnRGVsZXRlZC4nLCAnb2snKVxyXG4gIH1cclxuXHJcbiAgLy8gQ2xlYXIgd2lwZXMgaW1tZWRpYXRlbHkgYW5kIGlzIHVuZG9hYmxlIOKAlCBubyBjb25maXJtIGRpYWxvZy4gKFRoZSBvbGRcclxuICAvLyBpbmxpbmUgY29uZmlybSByZW5kZXJlZCBiZWxvdyB0aGUgU2F2ZSBidXR0b24gYW5kIHRocmVlIHRleHQgaW5wdXRzIGluc2lkZVxyXG4gIC8vIGEgc2Nyb2xsaW5nIHBhbmVsLCBzbyBvbiBhIHNob3J0IHBhbmVsIGl0IGZlbGwgYmVsb3cgdGhlIGZvbGQgYW5kIENsZWFyXHJcbiAgLy8gbG9va2VkIGRlYWQuKVxyXG4gIGNvbnN0IGRvQ2xlYXIgPSAoKSA9PiB7XHJcbiAgICBjb25zdCBzdCA9IHN0YXRlUmVmLmN1cnJlbnRcclxuICAgIGlmICghc3QpIHsgc2F5KCdNYXAgbm90IHJlYWR5IHlldC4nLCAnd2FybicpOyByZXR1cm4gfVxyXG4gICAgY29uc3QgbiA9IHN0LmxheWVyLmdyYXBoaWNzLmxlbmd0aFxyXG4gICAgaWYgKCFuKSB7IHNheSgnTm90aGluZyB0byBjbGVhci4nLCAnaW5mbycpOyByZXR1cm4gfVxyXG4gICAgY2xlYXJTa2V0Y2goc3QpXHJcbiAgICBzZXRSZXZpc2lvbigocikgPT4gciArIDEpXHJcbiAgICBzYXkoYENsZWFyZWQgJHtufSBpdGVtJHtuID09PSAxID8gJycgOiAncyd9IOKAlCBVbmRvIHJlc3RvcmVzIHRoZW0uYCwgJ29rJylcclxuICB9XHJcblxyXG4gIC8vIC0tLS0gc2F2ZSAtLS0tXHJcbiAgY29uc3QgYXV0b1RpdGxlID0gKCkgPT5cclxuICAgIGAke2NmZy5jbGllbnROYW1lIHx8ICdXUkknfSBicmllZmluZyAke25ldyBEYXRlKCkudG9Mb2NhbGVTdHJpbmcoJ2VuLVVTJywge1xyXG4gICAgICB5ZWFyOiAnbnVtZXJpYycsIG1vbnRoOiAnMi1kaWdpdCcsIGRheTogJzItZGlnaXQnLCBob3VyOiAnMi1kaWdpdCcsIG1pbnV0ZTogJzItZGlnaXQnLCBob3VyMTI6IGZhbHNlLFxyXG4gICAgfSl9YFxyXG5cclxuICBjb25zdCBkb1NhdmUgPSBhc3luYyAoKSA9PiB7XHJcbiAgICBjb25zdCB2aWV3ID0gdmlld1JlZi5jdXJyZW50XHJcbiAgICBjb25zdCBzdCA9IHN0YXRlUmVmLmN1cnJlbnRcclxuICAgIGlmICghdmlldyB8fCAhc3QgfHwgc2F2aW5nKSByZXR1cm5cclxuICAgIGlmICghY2ZnLnNlcnZpY2VVcmwpIHsgc2F5KCdObyBzYXZlIGxheWVyIGNvbmZpZ3VyZWQg4oCUIHNldCBpdCBpbiB0aGUgd2lkZ2V0IHNldHRpbmdzLicsICdlcnInKTsgcmV0dXJuIH1cclxuICAgIGhpZGVMYWJlbEJveCgpXHJcbiAgICB0cnkgeyBzdm1SZWYuY3VycmVudD8uY2FuY2VsKCkgfSBjYXRjaCAoZSkge31cclxuICAgIGNvbnN0IHNrZXRjaEpzb24gPSBzZXJpYWxpemVTa2V0Y2godmlldywgc3QsIHdlYm1hcElkKCksIGNmZy5tYXBLZXkgfHwgJ3Jlc3BvbnNlJylcclxuICAgIGlmIChza2V0Y2hKc29uID09PSBudWxsKSB7XHJcbiAgICAgIHNheSgnTWFya3VwIHRvbyBjb21wbGV4IHRvIHNhdmUgZm9yIHJlLWVkaXRpbmcg4oCUIHNpbXBsaWZ5IChVbmRvL0NsZWFyKSBhbmQgc2F2ZSBhZ2Fpbi4nLCAnZXJyJylcclxuICAgICAgcmV0dXJuXHJcbiAgICB9XHJcbiAgICAvLyB2aWV3LmV4dGVudCBpcyBudWxsIHVudGlsIHRoZSB2aWV3IHNldHRsZXM7IHRoZSBvbGQgY29kZSBndWFyZGVkIGl0IG9uIG9uZVxyXG4gICAgLy8gbGluZSBhbmQgdGhlbiBkZXJlZmVyZW5jZWQgLmNlbnRlciBvbiB0aGUgbmV4dCwgd2hpY2ggaXMgb25lIG9mIHRoZSB3YXlzXHJcbiAgICAvLyBTYXZlIFwiZmFpbGVkIGludGVybWl0dGVudGx5XCIuXHJcbiAgICBjb25zdCBjZW50cmUgPSB2aWV3LmV4dGVudD8uY2VudGVyIHx8ICh2aWV3IGFzIGFueSkuY2VudGVyXHJcbiAgICBpZiAoIWNlbnRyZSkgeyBzYXkoJ01hcCBpcyBzdGlsbCBsb2FkaW5nIOKAlCB0cnkgYWdhaW4gaW4gYSBtb21lbnQuJywgJ3dhcm4nKTsgcmV0dXJuIH1cclxuXHJcbiAgICAvLyBUaGUgcHJldmlvdXMgc2F2ZSBtYXkgc3RpbGwgYmUgbWlzc2luZyBpdHMgaW1hZ2UuIFNhdmluZyBhZ2FpbiBpcyBhbHdheXNcclxuICAgIC8vIGFsbG93ZWQg4oCUIGEgYnJpZWZpbmcgbXVzdCBuZXZlciBiZSBibG9ja2VkIOKAlCBidXQgc2F5IHNvLCBiZWNhdXNlIHRoZSBvbGRcclxuICAgIC8vIGNvZGUgc2lsZW50bHkgZHJvcHBlZCB0aGUgb25seSBoYW5kbGUgdG8gdGhhdCBpbWFnZS1sZXNzIHJvdy5cclxuICAgIGNvbnN0IG9ycGhhbiA9IGZhaWxlZFNob3QgPyBmYWlsZWRTaG90Lm9pZCA6IG51bGxcclxuICAgIHNldFNhdmluZyh0cnVlKVxyXG4gICAgY29uc3Qgc2F2ZWRUaXRsZSA9IHRpdGxlUmVmLmN1cnJlbnQudHJpbSgpIHx8IGF1dG9UaXRsZSgpXHJcbiAgICB0cnkge1xyXG4gICAgICAvLyBSb3cgRklSU1QsIGltYWdlIHNlY29uZC4gVGhlIG9sZCBvcmRlciBjYXB0dXJlZCB0aGUgc2NyZWVuc2hvdCBiZWZvcmVcclxuICAgICAgLy8gd3JpdGluZyBhbnl0aGluZywgaW5zaWRlIHRoZSBzYW1lIHRyeSDigJQgc28gYSB0YWludGVkIGNhbnZhcyBvciBhIGxvc3RcclxuICAgICAgLy8gV2ViR0wgY29udGV4dCBsb3N0IHRoZSB3aG9sZSBicmllZmluZy4gcGVyc2lzdGVuY2UudHMgYWx3YXlzIGRvY3VtZW50ZWRcclxuICAgICAgLy8gXCJyb3cgZmlyc3QsIHRoZW4gYXR0YWNobWVudFwiOyB0aGlzIG1ha2VzIHRoZSBjYWxsZXIgaG9ub3VyIGl0LlxyXG4gICAgICBzYXkoJ1NhdmluZyBtYXJrdXDigKYnLCAnaW5mbycpXHJcbiAgICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IHNhdmVQcmVzZW50YXRpb24oe1xyXG4gICAgICAgIHNlcnZpY2VVcmw6IGNmZy5zZXJ2aWNlVXJsLCBwb3J0YWxVcmw6IGNmZy5wb3J0YWxVcmwsXHJcbiAgICAgICAgdGl0bGU6IHNhdmVkVGl0bGUsXHJcbiAgICAgICAgYXV0aG9yOiBhdXRob3IudHJpbSgpLCBjbGllbnROYW1lOiBjZmcuY2xpZW50TmFtZSB8fCAnJyxcclxuICAgICAgICBwcm9qZWN0TmFtZTogcHJvamVjdC50cmltKCksIHdlYm1hcElkOiB3ZWJtYXBJZCgpLFxyXG4gICAgICAgIG1hcEtleTogY2ZnLm1hcEtleSB8fCAncmVzcG9uc2UnLFxyXG4gICAgICAgIGV4dGVudEpzb246IHZpZXcuZXh0ZW50ID8gSlNPTi5zdHJpbmdpZnkodmlldy5leHRlbnQudG9KU09OKCkpIDogJycsXHJcbiAgICAgICAgc2tldGNoSnNvbiwgY2VudGVyOiBjZW50cmUsIHNjcmVlbnNob3REYXRhVXJsOiBudWxsLFxyXG4gICAgICB9KVxyXG5cclxuICAgICAgLy8gTm93IHRoZSBwaWN0dXJlLiBGYWlsaW5nIGhlcmUgY29zdHMgdGhlIGltYWdlLCBuZXZlciB0aGUgYnJpZWZpbmcuXHJcbiAgICAgIGxldCBzaG90VXJsOiBzdHJpbmcgPSBudWxsXHJcbiAgICAgIHNheSgnQ2FwdHVyaW5nIG1hcOKApicsICdpbmZvJylcclxuICAgICAgdHJ5IHtcclxuICAgICAgICBjb25zdCB3ID0gTWF0aC5taW4oTWF0aC5yb3VuZCh2aWV3LndpZHRoICogKHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvIHx8IDEpKSwgMTYwMClcclxuICAgICAgICBzaG90VXJsID0gKGF3YWl0IHdpdGhEZWFkbGluZSh2aWV3LnRha2VTY3JlZW5zaG90KHtcclxuICAgICAgICAgIGZvcm1hdDogJ2pwZycsIHF1YWxpdHk6IDk1LCB3aWR0aDogdyxcclxuICAgICAgICAgIGhlaWdodDogTWF0aC5yb3VuZCh3ICogdmlldy5oZWlnaHQgLyB2aWV3LndpZHRoKSxcclxuICAgICAgICB9IGFzIGFueSksIDIwMDAwLCAnbWFwIGNhcHR1cmUnKSkuZGF0YVVybFxyXG4gICAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgICAgc2hvdFVybCA9IG51bGxcclxuICAgICAgfVxyXG5cclxuICAgICAgY29uc3Qgc3RhbXAgPSBuZXcgRGF0ZSgpLnRvTG9jYWxlVGltZVN0cmluZyhbXSwgeyBob3VyOiAnMi1kaWdpdCcsIG1pbnV0ZTogJzItZGlnaXQnIH0pXHJcbiAgICAgIGlmICghc2hvdFVybCkge1xyXG4gICAgICAgIHNldEZhaWxlZFNob3QoeyBvaWQ6IHJlc3VsdC5vYmplY3RJZCwgZGF0YVVybDogbnVsbCB9KVxyXG4gICAgICAgIHNheShgU2F2ZWQg4oCcJHtzYXZlZFRpdGxlfeKAnSBhdCAke3N0YW1wfSDigJQgbWFya3VwIG9ubHksIHRoZSBtYXAgaW1hZ2UgY291bGQgbm90IGJlIGNhcHR1cmVkLmAsICd3YXJuJylcclxuICAgICAgfSBlbHNlIHtcclxuICAgICAgICBjb25zdCBhdHQgPSBhd2FpdCByZXRyeUF0dGFjaG1lbnQoY2ZnLnNlcnZpY2VVcmwsIGNmZy5wb3J0YWxVcmwsIHJlc3VsdC5vYmplY3RJZCwgc2hvdFVybClcclxuICAgICAgICBpZiAoYXR0Lm9rKSB7XHJcbiAgICAgICAgICBzZXRGYWlsZWRTaG90KG51bGwpXHJcbiAgICAgICAgICBzYXkoYFNhdmVkIOKAnCR7c2F2ZWRUaXRsZX3igJ0gYXQgJHtzdGFtcH0g4oCUIG1hcmt1cCBhbmQgaW1hZ2UgYXJlIG9uIHJlY29yZC5gLCAnb2snKVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICBzZXRGYWlsZWRTaG90KHsgb2lkOiByZXN1bHQub2JqZWN0SWQsIGRhdGFVcmw6IHNob3RVcmwgfSlcclxuICAgICAgICAgIHNheShgU2F2ZWQg4oCcJHtzYXZlZFRpdGxlfeKAnSBhdCAke3N0YW1wfSBXSVRIT1VUIHRoZSBpbWFnZSAoJHthdHQuZXJyb3J9KS4gVGFwIOKAnFJldHJ5IGltYWdl4oCdLmAsICd3YXJuJylcclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuICAgICAgaWYgKG9ycGhhbikge1xyXG4gICAgICAgIHNheShgJHtzdGF0dXNSZWYuY3VycmVudH0gKG5vdGU6IHRoZSBlYXJsaWVyIHNhdmUgIyR7b3JwaGFufSBpcyBzdGlsbCB3aXRob3V0IGl0cyBpbWFnZSlgLCAnd2FybicpXHJcbiAgICAgIH1cclxuICAgICAgc2V0VGl0bGUoJycpXHJcbiAgICAgIHJlZnJlc2hMaXN0KCkgICAvLyBhbHdheXMsIG5vdCBvbmx5IHdoZW4gdGhlIGFyY2hpdmUgaGFwcGVucyB0byBiZSBvcGVuXHJcbiAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgIHNheSgnU2F2ZSBmYWlsZWQ6ICcgKyBTdHJpbmcoKGUgYXMgRXJyb3IpLm1lc3NhZ2UgfHwgZSksICdlcnInKVxyXG4gICAgfSBmaW5hbGx5IHtcclxuICAgICAgc2V0U2F2aW5nKGZhbHNlKVxyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgY29uc3QgZG9SZXRyeUF0dGFjaG1lbnQgPSBhc3luYyAoKSA9PiB7XHJcbiAgICBpZiAoIWZhaWxlZFNob3QpIHJldHVyblxyXG4gICAgc2V0U2F2aW5nKHRydWUpXHJcbiAgICB0cnkge1xyXG4gICAgICAvLyBBIGNhcHR1cmUgZmFpbHVyZSBsZWF2ZXMgbm8gZGF0YVVybCB0byByZXRyeSDigJQgZ3JhYiBhIGZyZXNoIG9uZS5cclxuICAgICAgbGV0IGRhdGFVcmwgPSBmYWlsZWRTaG90LmRhdGFVcmxcclxuICAgICAgaWYgKCFkYXRhVXJsKSB7XHJcbiAgICAgICAgY29uc3QgdmlldyA9IHZpZXdSZWYuY3VycmVudFxyXG4gICAgICAgIGlmICghdmlldykgeyBzYXkoJ01hcCBub3QgcmVhZHkuJywgJ3dhcm4nKTsgcmV0dXJuIH1cclxuICAgICAgICBzYXkoJ0NhcHR1cmluZyBtYXDigKYnLCAnaW5mbycpXHJcbiAgICAgICAgY29uc3QgdyA9IE1hdGgubWluKE1hdGgucm91bmQodmlldy53aWR0aCAqICh3aW5kb3cuZGV2aWNlUGl4ZWxSYXRpbyB8fCAxKSksIDE2MDApXHJcbiAgICAgICAgZGF0YVVybCA9IChhd2FpdCB3aXRoRGVhZGxpbmUodmlldy50YWtlU2NyZWVuc2hvdCh7XHJcbiAgICAgICAgICBmb3JtYXQ6ICdqcGcnLCBxdWFsaXR5OiA5NSwgd2lkdGg6IHcsXHJcbiAgICAgICAgICBoZWlnaHQ6IE1hdGgucm91bmQodyAqIHZpZXcuaGVpZ2h0IC8gdmlldy53aWR0aCksXHJcbiAgICAgICAgfSBhcyBhbnkpLCAyMDAwMCwgJ21hcCBjYXB0dXJlJykpLmRhdGFVcmxcclxuICAgICAgfVxyXG4gICAgICBjb25zdCBhdHQgPSBhd2FpdCByZXRyeUF0dGFjaG1lbnQoY2ZnLnNlcnZpY2VVcmwsIGNmZy5wb3J0YWxVcmwsIGZhaWxlZFNob3Qub2lkLCBkYXRhVXJsKVxyXG4gICAgICBpZiAoYXR0Lm9rKSB7IHNldEZhaWxlZFNob3QobnVsbCk7IHNheSgnSW1hZ2UgYXR0YWNoZWQuJywgJ29rJykgfVxyXG4gICAgICBlbHNlIHNheSgnSW1hZ2UgcmV0cnkgZmFpbGVkOiAnICsgYXR0LmVycm9yLCAnd2FybicpXHJcbiAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgIHNheSgnSW1hZ2UgcmV0cnkgZmFpbGVkOiAnICsgU3RyaW5nKChlIGFzIEVycm9yKS5tZXNzYWdlIHx8IGUpLCAnd2FybicpXHJcbiAgICB9IGZpbmFsbHkge1xyXG4gICAgICBzZXRTYXZpbmcoZmFsc2UpXHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvLyAtLS0tIHNhdmVkIGFyY2hpdmUgLS0tLVxyXG4gIGNvbnN0IHJlZnJlc2hMaXN0ID0gYXN5bmMgKCkgPT4ge1xyXG4gICAgaWYgKCFjZmcuc2VydmljZVVybCkgcmV0dXJuXHJcbiAgICBzZXRMaXN0TG9hZGluZyh0cnVlKVxyXG4gICAgdHJ5IHtcclxuICAgICAgc2V0Um93cyhhd2FpdCBsaXN0UHJlc2VudGF0aW9ucyhjZmcuc2VydmljZVVybCwgY2ZnLnBvcnRhbFVybCwgY2ZnLmNsaWVudE5hbWUgfHwgJycsIDUwKSlcclxuICAgIH0gY2F0Y2ggKGUpIHtcclxuICAgICAgc2F5KCdDb3VsZCBub3QgbG9hZCBzYXZlZCBicmllZmluZ3M6ICcgKyBTdHJpbmcoKGUgYXMgRXJyb3IpLm1lc3NhZ2UgfHwgZSksICdlcnInKVxyXG4gICAgfSBmaW5hbGx5IHtcclxuICAgICAgc2V0TGlzdExvYWRpbmcoZmFsc2UpXHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBjb25zdCB0b2dnbGVMaXN0ID0gKCkgPT4ge1xyXG4gICAgY29uc3Qgb3BlbiA9ICFsaXN0T3BlblxyXG4gICAgc2V0TGlzdE9wZW4ob3BlbilcclxuICAgIGlmIChvcGVuICYmIHJvd3MgPT09IG51bGwpIHJlZnJlc2hMaXN0KClcclxuICB9XHJcblxyXG4gIGNvbnN0IGRvTG9hZCA9IChyb3c6IFNhdmVkUm93KSA9PiB7XHJcbiAgICBjb25zdCBhcHBseSA9IGFzeW5jICgpID0+IHtcclxuICAgICAgY29uc3QgdmlldyA9IHZpZXdSZWYuY3VycmVudFxyXG4gICAgICBjb25zdCBzdCA9IHN0YXRlUmVmLmN1cnJlbnRcclxuICAgICAgaWYgKCF2aWV3IHx8ICFzdCkgcmV0dXJuXHJcbiAgICAgIHRyeSB7XHJcbiAgICAgICAgLy8gdGhlIGxpc3Qgbm8gbG9uZ2VyIGNhcnJpZXMgc2tldGNoX2pzb24gKGl0IHdhcyB+MTAgTUIgYWNyb3NzIDUwIHJvd3MpXHJcbiAgICAgICAgc2F5KCdMb2FkaW5nIGJyaWVmaW5n4oCmJywgJ2luZm8nKVxyXG4gICAgICAgIGNvbnN0IGpzb24gPSByb3cuc2tldGNoSnNvbiB8fCBhd2FpdCBsb2FkU2tldGNoSnNvbihjZmcuc2VydmljZVVybCwgcm93Lm9iamVjdElkKVxyXG4gICAgICAgIHN0LmxheWVyLnJlbW92ZUFsbCgpXHJcbiAgICAgICAgc3QudW5kb1N0YWNrLmxlbmd0aCA9IDBcclxuICAgICAgICBjb25zdCBwYXJzZWQgPSBKU09OLnBhcnNlKGpzb24gfHwgJ3t9JylcclxuICAgICAgICAvLyByZXN0b3JlU2tldGNoIHB1c2hlcyBpdHMgb3duIHNpbmdsZSAnYWRkJyBlbnRyeSwgc28gVW5kbyBub3cgYmFja3NcclxuICAgICAgICAvLyBvdXQgYSBsb2FkLiBQcmV2aW91c2x5IHRoZSBzdGFjayB3YXMgemVyb2VkIGFuZCBub3RoaW5nIHJlLWZpbGxlZCBpdCxcclxuICAgICAgICAvLyB3aGljaCBtYWRlIFVuZG8gYSBwZXJtYW5lbnQgbm8tb3AgYWZ0ZXIgb3BlbmluZyBhIHNhdmVkIGJyaWVmaW5nLlxyXG4gICAgICAgIHJlc3RvcmVTa2V0Y2godmlldywgc3QsIHBhcnNlZClcclxuICAgICAgICBzZXRSZXZpc2lvbigobikgPT4gbiArIDEpXHJcbiAgICAgICAgbGV0IG5vdGUgPSBgTG9hZGVkIFwiJHtyb3cudGl0bGV9XCIg4oCUIGZ1bGx5IGVkaXRhYmxlLmBcclxuICAgICAgICBpZiAocGFyc2VkLndlYm1hcElkICYmIHBhcnNlZC53ZWJtYXBJZCAhPT0gd2VibWFwSWQoKSkgbm90ZSArPSAnIChEcmF3biBvbiBhIGRpZmZlcmVudCB3ZWIgbWFwIOKAlCBwb3NpdGlvbnMgYXJlIHN0aWxsIGdlb3JlZmVyZW5jZWQuKSdcclxuICAgICAgICBlbHNlIGlmIChyb3cubWFwS2V5ICYmIHJvdy5tYXBLZXkgIT09IChjZmcubWFwS2V5IHx8ICdyZXNwb25zZScpKSBub3RlICs9IGAgKFNhdmVkIGZyb20gdGhlICR7cm93Lm1hcEtleX0gbWFwLilgXHJcbiAgICAgICAgc2F5KG5vdGUsICdvaycpXHJcbiAgICAgIH0gY2F0Y2ggKGUpIHtcclxuICAgICAgICBzYXkoJ0NvdWxkIG5vdCByZXN0b3JlIHRoYXQgc2tldGNoOiAnICsgU3RyaW5nKChlIGFzIEVycm9yKS5tZXNzYWdlIHx8IGUpLCAnZXJyJylcclxuICAgICAgfVxyXG4gICAgfVxyXG4gICAgaWYgKHN0YXRlUmVmLmN1cnJlbnQ/LmxheWVyLmdyYXBoaWNzLmxlbmd0aCkge1xyXG4gICAgICBzZXRDb25maXJtKHsgbXNnOiAnUmVwbGFjZSB0aGUgY3VycmVudCBtYXJrdXAgd2l0aCB0aGlzIHNhdmVkIG9uZT8nLCB5ZXM6ICdSZXBsYWNlJywgZm46IGFwcGx5IH0pXHJcbiAgICB9IGVsc2UgYXBwbHkoKVxyXG4gIH1cclxuXHJcbiAgY29uc3QgZG9EZWxldGVSb3cgPSAocm93OiBTYXZlZFJvdykgPT4ge1xyXG4gICAgc2V0Q29uZmlybSh7XHJcbiAgICAgIG1zZzogYERlbGV0ZSBcIiR7cm93LnRpdGxlfVwiPyBUaGUgaW1hZ2UgZ29lcyB3aXRoIGl0LmAsIHllczogJ0RlbGV0ZScsXHJcbiAgICAgIGZuOiBhc3luYyAoKSA9PiB7XHJcbiAgICAgICAgdHJ5IHtcclxuICAgICAgICAgIGF3YWl0IGRlbGV0ZVByZXNlbnRhdGlvbihjZmcuc2VydmljZVVybCwgcm93Lm9iamVjdElkKVxyXG4gICAgICAgICAgc2V0Um93cygocHJldikgPT4gKHByZXYgfHwgW10pLmZpbHRlcigocikgPT4gci5vYmplY3RJZCAhPT0gcm93Lm9iamVjdElkKSlcclxuICAgICAgICAgIHNheSgnRGVsZXRlZC4nLCAnaW5mbycpXHJcbiAgICAgICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICAgICAgc2F5KCdEZWxldGUgZmFpbGVkOiAnICsgU3RyaW5nKChlIGFzIEVycm9yKS5tZXNzYWdlIHx8IGUpLCAnZXJyJylcclxuICAgICAgICB9XHJcbiAgICAgIH0sXHJcbiAgICB9KVxyXG4gIH1cclxuXHJcbiAgLy8gSG9uZXN0IGFmZm9yZGFuY2VzOiBnYXRlIGVhY2ggYnV0dG9uIG9uIHdoYXQgaXQgYWN0dWFsbHkgbmVlZHMsIG5vdCBvblxyXG4gIC8vIGBqbXZgLiBgcmV2aXNpb25gIGlzIGluIHRoZSBkZXBzIGJ5IGJlaW5nIHJlYWQgaGVyZSDigJQgaXQgcmUtcmVuZGVycyB0aGVzZS5cclxuICB2b2lkIHJldmlzaW9uXHJcbiAgY29uc3QgYXJtZWQgPSAhIWptdiAmJiBhcm1lZFJlZi5jdXJyZW50XHJcbiAgY29uc3QgY2FuVW5kbyA9IGFybWVkICYmICEhc3RhdGVSZWYuY3VycmVudD8udW5kb1N0YWNrLmxlbmd0aFxyXG4gIGNvbnN0IGNhbkNsZWFyID0gYXJtZWQgJiYgISFzdGF0ZVJlZi5jdXJyZW50Py5sYXllci5ncmFwaGljcy5sZW5ndGhcclxuICBjb25zdCBjYW5EZWxldGUgPSBhcm1lZCAmJiAoXHJcbiAgICAhIWxhYmVsU3RhdGVSZWYuY3VycmVudD8udGFyZ2V0IHx8ICEhKHN2bVJlZi5jdXJyZW50IGFzIGFueSk/LnVwZGF0ZUdyYXBoaWNzPy5sZW5ndGgpXHJcblxyXG4gIC8vIC0tLS0gcmVuZGVyIC0tLS1cclxuICBjb25zdCBzdGF0dXNDb2xvciA9IHsgaW5mbzogQy5kaW0sIG9rOiAnIzIyYzU1ZScsIHdhcm46ICcjZjVjNTE4JywgZXJyOiBDLmFjY2VudCB9W3N0YXR1cy50eXBlXVxyXG4gIGNvbnN0IGZtdERhdGUgPSAobXM6IG51bWJlciB8IG51bGwpID0+IG1zID8gbmV3IERhdGUobXMpLnRvTG9jYWxlU3RyaW5nKCdlbi1VUycsIHsgbW9udGg6ICdzaG9ydCcsIGRheTogJ251bWVyaWMnLCBob3VyOiAnbnVtZXJpYycsIG1pbnV0ZTogJzItZGlnaXQnIH0pIDogJydcclxuXHJcbiAgcmV0dXJuIChcclxuICAgIDxkaXYgY2xhc3NOYW1lPVwiamltdS13aWRnZXRcIiBzdHlsZT17e1xyXG4gICAgICBwYWRkaW5nOiAxMiwgb3ZlcmZsb3c6ICdhdXRvJywgZm9udFNpemU6IDE0LCBiYWNrZ3JvdW5kOiBDLnN1cmZhY2UsXHJcbiAgICAgIGNvbG9yOiBDLnRleHQsIGZvbnRGYW1pbHk6IFwiJ1NlZ29lIFVJJywgc3lzdGVtLXVpLCBzYW5zLXNlcmlmXCIsXHJcbiAgICB9fT5cclxuICAgICAge21hcEJpbmRpbmd9XHJcbiAgICAgIHttYXBXYXJuaW5nfVxyXG5cclxuICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogNiwgbWFyZ2luQm90dG9tOiA4IH19PlxyXG4gICAgICAgIHsoWydwYW4nLCAnbGluZScsICdwb2x5Z29uJywgJ2xhYmVsJywgJ3NlbGVjdCddIGFzIFRvb2xbXSkubWFwKCh0KSA9PiAoXHJcbiAgICAgICAgICA8YnV0dG9uIGtleT17dH0gc3R5bGU9e3Rvb2xCdG4odG9vbCA9PT0gdCl9IGRpc2FibGVkPXsham12fSBvbkNsaWNrPXsoKSA9PiBzZXRUb29sKHQpfT5cclxuICAgICAgICAgICAge3QgPT09ICdwYW4nID8gJ1BhbicgOiB0ID09PSAnbGluZScgPyAnTGluZScgOiB0ID09PSAncG9seWdvbicgPyAnQXJlYScgOiB0ID09PSAnbGFiZWwnID8gJ0xhYmVsJyA6ICdTZWxlY3QnfVxyXG4gICAgICAgICAgPC9idXR0b24+XHJcbiAgICAgICAgKSl9XHJcbiAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogNiwgbWFyZ2luQm90dG9tOiA4LCBhbGlnbkl0ZW1zOiAnY2VudGVyJywgZmxleFdyYXA6ICd3cmFwJyB9fT5cclxuICAgICAgICB7U1dBVENIRVMubWFwKChoZXgpID0+IChcclxuICAgICAgICAgIDxidXR0b24ga2V5PXtoZXh9IHRpdGxlPXtoZXh9IG9uQ2xpY2s9eygpID0+IHBpY2tDb2xvcihoZXgpfSBzdHlsZT17e1xyXG4gICAgICAgICAgICB3aWR0aDogNDAsIGhlaWdodDogNDAsIGJvcmRlclJhZGl1czogOCwgYmFja2dyb3VuZDogaGV4LCBjdXJzb3I6ICdwb2ludGVyJyxcclxuICAgICAgICAgICAgYm9yZGVyOiBjb2xvciA9PT0gaGV4ID8gYDNweCBzb2xpZCAke0MudGV4dH1gIDogYDFweCBzb2xpZCAke0MuYm9yZGVyfWAsXHJcbiAgICAgICAgICAgIHRvdWNoQWN0aW9uOiAnbWFuaXB1bGF0aW9uJyxcclxuICAgICAgICAgIH19IC8+XHJcbiAgICAgICAgKSl9XHJcbiAgICAgICAgPHNlbGVjdCB2YWx1ZT17d2lkdGh9IG9uQ2hhbmdlPXsoZSkgPT4gcGlja1dpZHRoKE51bWJlcihlLnRhcmdldC52YWx1ZSkpfVxyXG4gICAgICAgICAgc3R5bGU9e3sgLi4uaW5wdXRTdHlsZSwgd2lkdGg6IDg0LCBtaW5IZWlnaHQ6IDQwIH19IHRpdGxlPVwiTGluZSB3aWR0aFwiPlxyXG4gICAgICAgICAgPG9wdGlvbiB2YWx1ZT17Mn0+RmluZTwvb3B0aW9uPlxyXG4gICAgICAgICAgPG9wdGlvbiB2YWx1ZT17M30+TWVkPC9vcHRpb24+XHJcbiAgICAgICAgICA8b3B0aW9uIHZhbHVlPXs1fT5UaGljazwvb3B0aW9uPlxyXG4gICAgICAgIDwvc2VsZWN0PlxyXG4gICAgICAgIDxzZWxlY3QgdmFsdWU9e3RleHRTaXplfSBvbkNoYW5nZT17KGUpID0+IHNldFRleHRTaXplKE51bWJlcihlLnRhcmdldC52YWx1ZSkpfVxyXG4gICAgICAgICAgc3R5bGU9e3sgLi4uaW5wdXRTdHlsZSwgd2lkdGg6IDkyLCBtaW5IZWlnaHQ6IDQwIH19IHRpdGxlPVwiTGFiZWwgc2l6ZVwiPlxyXG4gICAgICAgICAgPG9wdGlvbiB2YWx1ZT17MTF9PlRleHQgUzwvb3B0aW9uPlxyXG4gICAgICAgICAgPG9wdGlvbiB2YWx1ZT17MTR9PlRleHQgTTwvb3B0aW9uPlxyXG4gICAgICAgICAgPG9wdGlvbiB2YWx1ZT17MTh9PlRleHQgTDwvb3B0aW9uPlxyXG4gICAgICAgICAgPG9wdGlvbiB2YWx1ZT17MjR9PlRleHQgWEw8L29wdGlvbj5cclxuICAgICAgICA8L3NlbGVjdD5cclxuICAgICAgPC9kaXY+XHJcblxyXG4gICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiA2LCBtYXJnaW5Cb3R0b206IDEwIH19PlxyXG4gICAgICAgIDxidXR0b24gc3R5bGU9e3sgLi4uYnRuQmFzZSwgZmxleDogMSB9fSBkaXNhYmxlZD17IWNhblVuZG99IG9uQ2xpY2s9e2RvVW5kb31cclxuICAgICAgICAgIHRpdGxlPXtjYW5VbmRvID8gJ1VuZG8gdGhlIGxhc3QgY2hhbmdlJyA6ICdOb3RoaW5nIHRvIHVuZG8nfT5VbmRvPC9idXR0b24+XHJcbiAgICAgICAgPGJ1dHRvbiBzdHlsZT17eyAuLi5idG5CYXNlLCBmbGV4OiAxIH19IGRpc2FibGVkPXshY2FuRGVsZXRlfSBvbkNsaWNrPXtkb0RlbGV0ZX1cclxuICAgICAgICAgIHRpdGxlPXtjYW5EZWxldGUgPyAnRGVsZXRlIHRoZSBzZWxlY3RlZCBzaGFwZScgOiAnU2VsZWN0IGEgc2hhcGUgZmlyc3QnfT5EZWxldGU8L2J1dHRvbj5cclxuICAgICAgICA8YnV0dG9uIHN0eWxlPXt7IC4uLmJ0bkJhc2UsIGZsZXg6IDEgfX0gZGlzYWJsZWQ9eyFjYW5DbGVhcn0gb25DbGljaz17ZG9DbGVhcn1cclxuICAgICAgICAgIHRpdGxlPXtjYW5DbGVhciA/ICdSZW1vdmUgYWxsIG1hcmt1cCAodW5kb2FibGUpJyA6ICdOb3RoaW5nIHRvIGNsZWFyJ30+Q2xlYXI8L2J1dHRvbj5cclxuICAgICAgICB7ZHJhd2luZyAmJiAoXHJcbiAgICAgICAgICA8YnV0dG9uIHN0eWxlPXt7IC4uLmJ0bkJhc2UsIGZsZXg6IDEsIGJhY2tncm91bmQ6IEMuYWNjZW50LCBib3JkZXJDb2xvcjogQy5hY2NlbnQgfX1cclxuICAgICAgICAgICAgb25DbGljaz17KCkgPT4geyB0cnkgeyBzdm1SZWYuY3VycmVudD8uY29tcGxldGUoKSB9IGNhdGNoIChlKSB7fSB9fT5GaW5pc2g8L2J1dHRvbj5cclxuICAgICAgICApfVxyXG4gICAgICA8L2Rpdj5cclxuXHJcbiAgICAgIDxidXR0b24gZGlzYWJsZWQ9eyFqbXYgfHwgc2F2aW5nfSBvbkNsaWNrPXtkb1NhdmV9IHN0eWxlPXt7XHJcbiAgICAgICAgLi4uYnRuQmFzZSwgd2lkdGg6ICcxMDAlJywgbWluSGVpZ2h0OiA1NiwgZm9udFNpemU6IDE2LCBmb250V2VpZ2h0OiA3MDAsXHJcbiAgICAgICAgYmFja2dyb3VuZDogQy5hY2NlbnQsIGJvcmRlckNvbG9yOiBDLmFjY2VudCwgbWFyZ2luQm90dG9tOiA2LFxyXG4gICAgICAgIG9wYWNpdHk6ICgham12IHx8IHNhdmluZykgPyAwLjYgOiAxLFxyXG4gICAgICB9fT5cclxuICAgICAgICB7c2F2aW5nID8gJ1NhdmluZ+KApicgOiAnU2F2ZSBtYXJrdXAnfVxyXG4gICAgICA8L2J1dHRvbj5cclxuICAgICAge2ZhaWxlZFNob3QgJiYgKFxyXG4gICAgICAgIDxidXR0b24gZGlzYWJsZWQ9e3NhdmluZ30gb25DbGljaz17ZG9SZXRyeUF0dGFjaG1lbnR9XHJcbiAgICAgICAgICBzdHlsZT17eyAuLi5idG5CYXNlLCB3aWR0aDogJzEwMCUnLCBtYXJnaW5Cb3R0b206IDYsIGJvcmRlckNvbG9yOiAnI2Y1YzUxOCcgfX0+XHJcbiAgICAgICAgICBSZXRyeSBpbWFnZVxyXG4gICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICApfVxyXG4gICAgICB7c3RhdHVzLm1zZyAmJiAoXHJcbiAgICAgICAgPGRpdiBzdHlsZT17eyBjb2xvcjogc3RhdHVzQ29sb3IsIGZvbnRTaXplOiAxMywgbWFyZ2luQm90dG9tOiA4LCBsaW5lSGVpZ2h0OiAxLjM1IH19PntzdGF0dXMubXNnfTwvZGl2PlxyXG4gICAgICApfVxyXG5cclxuICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZ3JpZCcsIGdyaWRUZW1wbGF0ZUNvbHVtbnM6ICcxZnIgMWZyJywgZ2FwOiA2LCBtYXJnaW5Cb3R0b206IDEwIH19PlxyXG4gICAgICAgIDxpbnB1dCBzdHlsZT17eyAuLi5pbnB1dFN0eWxlLCBncmlkQ29sdW1uOiAnMSAvIHNwYW4gMicgfX0gcGxhY2Vob2xkZXI9XCJUaXRsZSAoYXV0byBpZiBibGFuaylcIlxyXG4gICAgICAgICAgdmFsdWU9e3RpdGxlfSBtYXhMZW5ndGg9ezI1NX0gb25DaGFuZ2U9eyhlKSA9PiBzZXRUaXRsZShlLnRhcmdldC52YWx1ZSl9IC8+XHJcbiAgICAgICAgPGlucHV0IHN0eWxlPXtpbnB1dFN0eWxlfSBwbGFjZWhvbGRlcj1cIkF1dGhvclwiIHZhbHVlPXthdXRob3J9IG1heExlbmd0aD17MTIwfVxyXG4gICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiBzZXRBdXRob3IoZS50YXJnZXQudmFsdWUpfSAvPlxyXG4gICAgICAgIDxpbnB1dCBzdHlsZT17aW5wdXRTdHlsZX0gcGxhY2Vob2xkZXI9XCJQcm9qZWN0IC8gaW5jaWRlbnRcIiB2YWx1ZT17cHJvamVjdH0gbWF4TGVuZ3RoPXsxMDB9XHJcbiAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHNldFByb2plY3QoZS50YXJnZXQudmFsdWUpfSAvPlxyXG4gICAgICA8L2Rpdj5cclxuXHJcbiAgICAgIHtjb25maXJtICYmIChcclxuICAgICAgICA8ZGl2IHN0eWxlPXt7XHJcbiAgICAgICAgICBiYWNrZ3JvdW5kOiBDLnN1cmZhY2VBbHQsIGJvcmRlcjogYDFweCBzb2xpZCAke0MuYWNjZW50fWAsIGJvcmRlclJhZGl1czogOCxcclxuICAgICAgICAgIHBhZGRpbmc6IDEwLCBtYXJnaW5Cb3R0b206IDEwLFxyXG4gICAgICAgIH19PlxyXG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBtYXJnaW5Cb3R0b206IDggfX0+e2NvbmZpcm0ubXNnfTwvZGl2PlxyXG4gICAgICAgICAgPGRpdiBzdHlsZT17eyBkaXNwbGF5OiAnZmxleCcsIGdhcDogNiB9fT5cclxuICAgICAgICAgICAgPGJ1dHRvbiBzdHlsZT17eyAuLi5idG5CYXNlLCBmbGV4OiAxLCBiYWNrZ3JvdW5kOiBDLmFjY2VudCwgYm9yZGVyQ29sb3I6IEMuYWNjZW50IH19XHJcbiAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4geyBjb25zdCBmbiA9IGNvbmZpcm0uZm47IHNldENvbmZpcm0obnVsbCk7IGZuKCkgfX0+e2NvbmZpcm0ueWVzfTwvYnV0dG9uPlxyXG4gICAgICAgICAgICA8YnV0dG9uIHN0eWxlPXt7IC4uLmJ0bkJhc2UsIGZsZXg6IDEgfX0gb25DbGljaz17KCkgPT4gc2V0Q29uZmlybShudWxsKX0+Q2FuY2VsPC9idXR0b24+XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgKX1cclxuXHJcbiAgICAgIDxidXR0b24gb25DbGljaz17dG9nZ2xlTGlzdH0gc3R5bGU9e3sgLi4uYnRuQmFzZSwgd2lkdGg6ICcxMDAlJywgbWFyZ2luQm90dG9tOiA4IH19PlxyXG4gICAgICAgIHtsaXN0T3BlbiA/ICdIaWRlIHNhdmVkIGJyaWVmaW5ncycgOiAnU2F2ZWQgYnJpZWZpbmdzJ31cclxuICAgICAgPC9idXR0b24+XHJcbiAgICAgIHtsaXN0T3BlbiAmJiAoXHJcbiAgICAgICAgPGRpdj5cclxuICAgICAgICAgIHtsaXN0TG9hZGluZyAmJiA8ZGl2IHN0eWxlPXt7IGNvbG9yOiBDLmRpbSB9fT5Mb2FkaW5n4oCmPC9kaXY+fVxyXG4gICAgICAgICAgeyFsaXN0TG9hZGluZyAmJiByb3dzICYmIHJvd3MubGVuZ3RoID09PSAwICYmIChcclxuICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBjb2xvcjogQy5kaW0gfX0+Tm8gc2F2ZWQgYnJpZWZpbmdzIGZvciB7Y2ZnLmNsaWVudE5hbWUgfHwgJ3RoaXMgY2xpZW50J30geWV0LjwvZGl2PlxyXG4gICAgICAgICAgKX1cclxuICAgICAgICAgIHshbGlzdExvYWRpbmcgJiYgKHJvd3MgfHwgW10pLm1hcCgocikgPT4gKFxyXG4gICAgICAgICAgICA8ZGl2IGtleT17ci5vYmplY3RJZH0gc3R5bGU9e3tcclxuICAgICAgICAgICAgICBkaXNwbGF5OiAnZmxleCcsIGdhcDogOCwgYWxpZ25JdGVtczogJ2NlbnRlcicsIHBhZGRpbmc6ICc4cHggNnB4JyxcclxuICAgICAgICAgICAgICBib3JkZXJCb3R0b206IGAxcHggc29saWQgJHtDLmJvcmRlcn1gLFxyXG4gICAgICAgICAgICB9fT5cclxuICAgICAgICAgICAgICB7ci50aHVtYlVybFxyXG4gICAgICAgICAgICAgICAgPyA8aW1nIHNyYz17ci50aHVtYlVybH0gYWx0PVwiXCIgbG9hZGluZz1cImxhenlcIiBkZWNvZGluZz1cImFzeW5jXCIgc3R5bGU9e3sgd2lkdGg6IDY0LCBoZWlnaHQ6IDQ0LCBvYmplY3RGaXQ6ICdjb3ZlcicsIGJvcmRlclJhZGl1czogNCwgZmxleFNocmluazogMCB9fSAvPlxyXG4gICAgICAgICAgICAgICAgOiA8ZGl2IHN0eWxlPXt7IHdpZHRoOiA2NCwgaGVpZ2h0OiA0NCwgYmFja2dyb3VuZDogQy5zdXJmYWNlQWx0LCBib3JkZXJSYWRpdXM6IDQsIGZsZXhTaHJpbms6IDAgfX0gLz59XHJcbiAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBmbGV4OiAxLCBtaW5XaWR0aDogMCB9fT5cclxuICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFdlaWdodDogNjAwLCB3aGl0ZVNwYWNlOiAnbm93cmFwJywgb3ZlcmZsb3c6ICdoaWRkZW4nLCB0ZXh0T3ZlcmZsb3c6ICdlbGxpcHNpcycgfX0+e3IudGl0bGV9PC9kaXY+XHJcbiAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGNvbG9yOiBDLmRpbSwgZm9udFNpemU6IDEyIH19PlxyXG4gICAgICAgICAgICAgICAgICB7Zm10RGF0ZShyLmNyZWF0ZWREYXRlKX17ci5hdXRob3IgPyBgIMK3ICR7ci5hdXRob3J9YCA6ICcnfXtyLm1hcEtleSA9PT0gJ3dpbGRmaXJlJyA/ICcgwrcgd2lsZGZpcmUgbWFwJyA6ICcnfVxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgPGJ1dHRvbiBzdHlsZT17eyAuLi5idG5CYXNlLCBtaW5XaWR0aDogNjAgfX0gb25DbGljaz17KCkgPT4gZG9Mb2FkKHIpfT5Mb2FkPC9idXR0b24+XHJcbiAgICAgICAgICAgICAgPGJ1dHRvbiBzdHlsZT17eyAuLi5idG5CYXNlLCBtaW5XaWR0aDogNDQsIGNvbG9yOiAnI2YwODA4MCcgfX0gb25DbGljaz17KCkgPT4gZG9EZWxldGVSb3cocil9PuKclTwvYnV0dG9uPlxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICkpfVxyXG4gICAgICAgICAgeyFsaXN0TG9hZGluZyAmJiByb3dzICYmIHJvd3MubGVuZ3RoID4gMCAmJiAoXHJcbiAgICAgICAgICAgIDxidXR0b24gc3R5bGU9e3sgLi4uYnRuQmFzZSwgd2lkdGg6ICcxMDAlJywgbWFyZ2luVG9wOiA4IH19IG9uQ2xpY2s9e3JlZnJlc2hMaXN0fT5SZWZyZXNoPC9idXR0b24+XHJcbiAgICAgICAgICApfVxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgICApfVxyXG4gICAgPC9kaXY+XHJcbiAgKVxyXG59XHJcblxyXG5leHBvcnQgZGVmYXVsdCBXaWRnZXRcclxuXG4gZXhwb3J0IGZ1bmN0aW9uIF9fc2V0X3dlYnBhY2tfcHVibGljX3BhdGhfXyh1cmwpIHsgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gPSB1cmwgfSJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==