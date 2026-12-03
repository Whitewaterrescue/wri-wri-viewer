System.register(["jimu-core/emotion","jimu-core","widgets/shared-code/map-view","esri/layers/GraphicsLayer","esri/Graphic","esri/geometry/Point","esri/geometry/Polyline","esri/core/reactiveUtils"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_widgets_shared_code_map_view__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_Graphic__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_geometry_Polyline__ = {};
	var __WEBPACK_EXTERNAL_MODULE_esri_core_reactiveUtils__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_widgets_shared_code_map_view__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_Graphic__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_geometry_Polyline__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_esri_core_reactiveUtils__, "__esModule", { value: true });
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
				__WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_Graphic__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_Graphic__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_geometry_Polyline__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_geometry_Polyline__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_esri_core_reactiveUtils__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_esri_core_reactiveUtils__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./your-extensions/widgets/downgradient/src/elevation.ts"
/*!***************************************************************!*\
  !*** ./your-extensions/widgets/downgradient/src/elevation.ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DEFAULT_ELEVATION_URL: () => (/* binding */ DEFAULT_ELEVATION_URL),
/* harmony export */   ELEVATION_VERSION: () => (/* binding */ ELEVATION_VERSION),
/* harmony export */   ElevationError: () => (/* binding */ ElevationError),
/* harmony export */   resolutionToMetres: () => (/* binding */ resolutionToMetres),
/* harmony export */   sampleElevations: () => (/* binding */ sampleElevations),
/* harmony export */   sourceLabel: () => (/* binding */ sourceLabel)
/* harmony export */ });
/**
 * elevation.ts — USGS 3DEP ImageServer sampling client.
 *
 * Service facts verified live 2026-08-25 (do not "optimise" these away):
 *
 *  - getSamples SILENTLY TRUNCATES at 1000 points. Sent 2000, got 1000 back,
 *    no error and no flag. We chunk at 400 and assert the returned count.
 *  - `resolution` comes back in the SOURCE raster's SR units, not the query SR:
 *    degrees for the arc-second mosaic members, metres for projected lidar
 *    members. Disambiguated in resolutionToMetres().
 *  - No mosaicRule needed: sortField="Best" / mosaicOperator="First" already
 *    serve best-available resolution.
 *  - Coverage is ALL of North America (BC, AB, MX, AK, HI), not CONUS. Points
 *    outside it are simply OMITTED from the response rather than returned null,
 *    so we pre-fill by locationId instead of zipping positionally.
 */
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const ELEVATION_VERSION = '1.0.0';
const DEFAULT_ELEVATION_URL = 'https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer';
/** Hard service limit is 1000; stay well under it. */
const CHUNK = 400;
const MAX_TRIES = 4;
class ElevationError extends Error {
    constructor(message, detail, nonRetryable = false) {
        super(message);
        this.name = 'ElevationError';
        this.detail = detail;
        this.nonRetryable = nonRetryable;
    }
}
/**
 * 3DEP answers a multipoint request differently depending on how much of it is
 * covered:
 *   - SOME points outside coverage -> they are omitted from `samples` (fine)
 *   - ALL points outside coverage  -> HTTP 400 "Invalid or missing input
 *     parameters" with a /vsimem/*.aux.xml cloud-open failure in details
 * The second case is a coverage answer wearing an error costume. Retrying it
 * just burns four round-trips before failing.
 */
function isCoverageError(e) {
    var _a, _b;
    if (!(e instanceof ElevationError))
        return false;
    const code = (_a = e.detail) === null || _a === void 0 ? void 0 : _a.code;
    if (code !== 400)
        return false;
    const blob = JSON.stringify(((_b = e.detail) === null || _b === void 0 ? void 0 : _b.details) || '') + ' ' + (e.message || '');
    return /Invalid or missing input parameters|Failed cloud operation|aux\.xml/i.test(blob);
}
/**
 * 3DEP reports `resolution` in the source raster's own SR units. Arc-second
 * members are geographic (degrees, e.g. 9.26e-05 = 10 m); lidar members are
 * projected (metres, e.g. 1). Anything below 0.01 must be degrees — no DEM in
 * the mosaic has a 1 cm ground sample distance.
 */
function resolutionToMetres(raw, latDeg) {
    const r = typeof raw === 'number' ? raw : parseFloat(raw);
    if (!isFinite(r) || r <= 0)
        return null;
    if (r < 0.01) {
        // degrees -> metres, latitude-corrected on the longitude axis
        const mPerDegLat = 111132.92 - 559.82 * Math.cos(2 * latDeg * Math.PI / 180);
        return r * mPerDegLat;
    }
    return r;
}
const sleep = (ms) => __awaiter(void 0, void 0, void 0, function* () { return yield new Promise(resolve => setTimeout(resolve, ms)); });
function postJson(url, params, signal) {
    return __awaiter(this, void 0, void 0, function* () {
        let last = null;
        for (let attempt = 0; attempt < MAX_TRIES; attempt++) {
            if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                throw new DOMException('Aborted', 'AbortError');
            try {
                const body = new URLSearchParams(params).toString();
                const res = yield fetch(url, {
                    method: 'POST',
                    body,
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    signal
                });
                if (!res.ok)
                    throw new ElevationError('Elevation service returned HTTP ' + res.status);
                const text = yield res.text();
                let json;
                try {
                    json = JSON.parse(text);
                }
                catch (e) {
                    // ArcGIS occasionally answers with an HTML error page
                    throw new ElevationError('Elevation service returned a malformed response');
                }
                if (json && json.error) {
                    const code = json.error.code;
                    const fatal = typeof code === 'number' && code >= 400 && code < 500;
                    throw new ElevationError(json.error.message || 'Elevation service error', json.error, fatal);
                }
                return json;
            }
            catch (e) {
                if ((e === null || e === void 0 ? void 0 : e.name) === 'AbortError')
                    throw e;
                // a 4xx is deterministic — retrying it just burns round-trips
                if (e instanceof ElevationError && e.nonRetryable)
                    throw e;
                last = e;
                if (attempt < MAX_TRIES - 1)
                    yield sleep(900 * (attempt + 1));
            }
        }
        throw new ElevationError('Elevation service unreachable after ' + MAX_TRIES + ' attempts: ' + ((last === null || last === void 0 ? void 0 : last.message) || last), last);
    });
}
/**
 * Sample the DEM at a list of [lon, lat] points.
 * Never throws for NoData — those come back as nulls in `values`.
 */
function sampleElevations(points, opts) {
    return __awaiter(this, void 0, void 0, function* () {
        const base = ((opts === null || opts === void 0 ? void 0 : opts.serviceUrl) || DEFAULT_ELEVATION_URL).replace(/\/+$/, '');
        const url = base + '/getSamples';
        const values = new Array(points.length).fill(null);
        const resolutions = new Array(points.length).fill(null);
        let answered = 0;
        for (let i0 = 0; i0 < points.length; i0 += CHUNK) {
            const chunk = points.slice(i0, i0 + CHUNK);
            let json;
            try {
                json = yield postJson(url, {
                    geometry: JSON.stringify({ points: chunk, spatialReference: { wkid: 4326 } }),
                    geometryType: 'esriGeometryMultipoint',
                    returnFirstValueOnly: 'true',
                    interpolation: 'RSP_BilinearInterpolation',
                    f: 'json'
                }, opts === null || opts === void 0 ? void 0 : opts.signal);
            }
            catch (e) {
                // whole chunk outside DEM coverage: leave its slots null and carry on,
                // so a partly-covered request still returns what it can
                if (isCoverageError(e))
                    continue;
                throw e;
            }
            const samples = Array.isArray(json === null || json === void 0 ? void 0 : json.samples) ? json.samples : [];
            if (samples.length > chunk.length) {
                throw new ElevationError('Elevation service returned more samples than requested');
            }
            for (const s of samples) {
                const id = s === null || s === void 0 ? void 0 : s.locationId;
                if (typeof id !== 'number' || id < 0 || id >= chunk.length)
                    continue;
                const v = parseFloat(s.value);
                if (!isFinite(v))
                    continue;
                const idx = i0 + id;
                values[idx] = v;
                resolutions[idx] = resolutionToMetres(s.resolution, points[idx][1]);
                answered++;
            }
        }
        return { values, resolutions, answered };
    });
}
/** Human label for the DEM behind a point, e.g. "3DEP 1 m lidar". */
function sourceLabel(resM) {
    if (resM == null)
        return 'no coverage';
    if (resM <= 1.5)
        return '3DEP ' + resM.toFixed(0) + ' m lidar';
    if (resM <= 12)
        return '3DEP 1/3 arc-second (~' + resM.toFixed(0) + ' m)';
    if (resM <= 40)
        return '3DEP 1 arc-second (~' + resM.toFixed(0) + ' m)';
    return '3DEP ~' + resM.toFixed(0) + ' m';
}


/***/ },

/***/ "./your-extensions/widgets/downgradient/src/gradient.ts"
/*!**************************************************************!*\
  !*** ./your-extensions/widgets/downgradient/src/gradient.ts ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GRADIENT_VERSION: () => (/* binding */ GRADIENT_VERSION),
/* harmony export */   agreementOf: () => (/* binding */ agreementOf),
/* harmony export */   analyze: () => (/* binding */ analyze),
/* harmony export */   cardinal: () => (/* binding */ cardinal),
/* harmony export */   circDiff: () => (/* binding */ circDiff),
/* harmony export */   mPerDeg: () => (/* binding */ mPerDeg),
/* harmony export */   planeFit: () => (/* binding */ planeFit),
/* harmony export */   ringPlan: () => (/* binding */ ringPlan),
/* harmony export */   verticalNoiseM: () => (/* binding */ verticalNoiseM)
/* harmony export */ });
/**
 * gradient.ts — downgradient direction from a DEM point sample set.
 *
 * PURE. No ArcGIS imports, no fetch, no DOM. Takes elevations, returns numbers.
 * Runs unmodified in Node (see test-gradient.mjs) and is portable to arcpy if a
 * precompute path is ever built.
 *
 * Method (least-squares plane fit over metric offsets):
 *   z = a*E + b*N + c   ->   steepest DESCENT vector = (-a, -b)
 *   azimuth = atan2(-a, -b), 0 = true north, clockwise
 *
 * Verified 2026-08-25 against live USGS 3DEP over the BNSF Gallatin corridor.
 */
const GRADIENT_VERSION = '1.0.0';
const DEFAULTS = {
    flatPct: 1.0,
    noiseFactor: 3,
    minDemPixelsAcross: 2,
    ditchScaleM: 10,
    consistentDeg: 15,
    scaleDependentDeg: 45
};
const DEG = Math.PI / 180;
/** Latitude-corrected metres per degree (WGS84). Never do this in Web Mercator. */
function mPerDeg(latDeg) {
    const p = latDeg * DEG;
    return {
        mLat: 111132.92 - 559.82 * Math.cos(2 * p) + 1.175 * Math.cos(4 * p),
        mLon: 111412.84 * Math.cos(p) - 93.5 * Math.cos(3 * p)
    };
}
/** Centre point + k evenly spaced bearings on each radius. */
function ringPlan(lat, lon, radii, k = 16) {
    const { mLat, mLon } = mPerDeg(lat);
    const points = [[lon, lat]];
    const offsets = [{ e: 0, n: 0 }];
    for (const R of radii) {
        for (let i = 0; i < k; i++) {
            const th = (2 * Math.PI * i) / k;
            const e = R * Math.sin(th);
            const n = R * Math.cos(th);
            points.push([lon + e / mLon, lat + n / mLat]);
            offsets.push({ e, n });
        }
    }
    return { points, offsets, radii: radii.slice(), k };
}
/**
 * Local vertical noise (m) for a DEM of the given ground sample distance.
 * Relative/local error, not absolute vertical accuracy — we compare neighbouring
 * cells, so any systematic datum offset cancels out.
 */
function verticalNoiseM(resM) {
    if (resM == null || !isFinite(resM))
        return 0.5;
    if (resM <= 1.5)
        return 0.10; // 3DEP QL1/QL2 lidar
    if (resM <= 5)
        return 0.30;
    if (resM <= 12)
        return 0.50; // 1/3 arc-second
    return 1.50; // 1 arc-second and coarser
}
const CARD = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
    'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
function cardinal(az) {
    return CARD[Math.round((((az % 360) + 360) % 360) / 22.5) % 16];
}
/** Smallest absolute difference between two azimuths, 0..180. */
function circDiff(a, b) {
    return Math.abs(((((a - b + 180) % 360) + 360) % 360) - 180);
}
/** Least-squares z = a*E + b*N + c. Returns null if under-determined or singular. */
function planeFit(offsets, z) {
    let Se = 0;
    let Sn = 0;
    let Sz = 0;
    let See = 0;
    let Snn = 0;
    let Sen = 0;
    let Sez = 0;
    let Snz = 0;
    let n = 0;
    let zmin = Infinity;
    let zmax = -Infinity;
    for (let i = 0; i < offsets.length; i++) {
        const v = z[i];
        if (v == null || !isFinite(v))
            continue;
        const e = offsets[i].e;
        const nn = offsets[i].n;
        Se += e;
        Sn += nn;
        Sz += v;
        See += e * e;
        Snn += nn * nn;
        Sen += e * nn;
        Sez += e * v;
        Snz += nn * v;
        if (v < zmin)
            zmin = v;
        if (v > zmax)
            zmax = v;
        n++;
    }
    if (n < 4)
        return null;
    // 3x3 augmented system, Gaussian elimination with partial pivoting
    const M = [
        [See, Sen, Se, Sez],
        [Sen, Snn, Sn, Snz],
        [Se, Sn, n, Sz]
    ];
    for (let c = 0; c < 3; c++) {
        let p = c;
        for (let r = c + 1; r < 3; r++)
            if (Math.abs(M[r][c]) > Math.abs(M[p][c]))
                p = r;
        if (Math.abs(M[p][c]) < 1e-12)
            return null;
        const tmp = M[c];
        M[c] = M[p];
        M[p] = tmp;
        for (let r = 0; r < 3; r++) {
            if (r === c)
                continue;
            const f = M[r][c] / M[c][c];
            for (let k = c; k < 4; k++)
                M[r][k] -= f * M[c][k];
        }
    }
    const a = M[0][3] / M[0][0];
    const b = M[1][3] / M[1][1];
    const c0 = M[2][3] / M[2][2];
    const zbar = Sz / n;
    let ssTot = 0;
    let ssRes = 0;
    for (let i = 0; i < offsets.length; i++) {
        const v = z[i];
        if (v == null || !isFinite(v))
            continue;
        const e = offsets[i].e;
        const nn = offsets[i].n;
        ssTot += (v - zbar) * (v - zbar);
        const pred = a * e + b * nn + c0;
        ssRes += (v - pred) * (v - pred);
    }
    // ssTot ~ 0 is the flat case, not a divide-by-zero
    const r2 = ssTot < 1e-9 ? null : 1 - ssRes / ssTot;
    return { a, b, r2, n, relief: zmax - zmin };
}
/** Classify agreement across the usable radii. */
function agreementOf(results, opts) {
    const o = Object.assign(Object.assign({}, DEFAULTS), (opts || {}));
    const usable = results.filter(r => r.usable && r.azimuth != null);
    const comparedRadii = usable.map(r => r.radiusM);
    if (usable.length === 0)
        return { level: 'NONE', maxDiffDeg: null, comparedRadii };
    if (usable.length === 1)
        return { level: 'SINGLE', maxDiffDeg: 0, comparedRadii };
    let max = 0;
    for (let i = 0; i < usable.length; i++) {
        for (let j = i + 1; j < usable.length; j++) {
            const d = circDiff(usable[i].azimuth, usable[j].azimuth);
            if (d > max)
                max = d;
        }
    }
    const level = max < o.consistentDeg
        ? 'CONSISTENT'
        : max <= o.scaleDependentDeg ? 'SCALE-DEPENDENT' : 'DIVERGENT';
    return { level, maxDiffDeg: max, comparedRadii };
}
/**
 * Full multi-scale analysis.
 * @param elevations aligned to plan.points; null where the DEM returned NoData
 * @param resolutions effective DEM ground sample distance (m) per point, or null
 */
function analyze(lat, lon, plan, elevations, resolutions, options) {
    const o = Object.assign(Object.assign({}, DEFAULTS), (options || {}));
    const k = plan.k;
    const radii = plan.radii;
    const offsets = plan.offsets;
    const notes = [];
    const centerElevM = elevations[0] == null ? null : elevations[0];
    const results = radii.map((R, ri) => {
        const lo = 1 + ri * k;
        const subOff = [offsets[0]].concat(offsets.slice(lo, lo + k));
        const subZ = [elevations[0]].concat(elevations.slice(lo, lo + k));
        const subRes = [resolutions[0]].concat(resolutions.slice(lo, lo + k));
        const known = subRes.filter(r => r != null && isFinite(r));
        const resolutionM = known.length ? Math.max.apply(null, known) : null;
        const base = {
            radiusM: R,
            azimuth: null,
            cardinal: null,
            slopePct: null,
            slopeDeg: null,
            r2: null,
            nSamples: 0,
            reliefM: null,
            resolutionM,
            subPixel: false,
            belowNoiseFloor: false,
            usable: false,
            reason: null
        };
        const fit = planeFit(subOff, subZ);
        if (!fit) {
            base.reason = 'No elevation data at this radius';
            return base;
        }
        const slopeRatio = Math.hypot(fit.a, fit.b);
        const azimuth = ((Math.atan2(-fit.a, -fit.b) / DEG) + 360) % 360;
        const subPixel = resolutionM != null && (2 * R) < o.minDemPixelsAcross * resolutionM;
        const noise = verticalNoiseM(resolutionM);
        const belowNoiseFloor = fit.relief < o.noiseFactor * noise;
        const slopePct = slopeRatio * 100;
        let reason = null;
        let usable = true;
        // order matters: report the most fundamental disqualifier first
        if (subPixel) {
            usable = false;
            reason = 'Ring spans under ' + o.minDemPixelsAcross + ' DEM cells here (' +
                (resolutionM == null ? '?' : resolutionM.toFixed(1)) +
                ' m) — not an independent second opinion';
        }
        else if (belowNoiseFloor) {
            usable = false;
            reason = 'Relief across this ring (' + fit.relief.toFixed(2) +
                ' m) is within DEM noise — direction is not meaningful';
        }
        else if (slopePct < o.flatPct) {
            usable = false;
            reason = 'Flat — path indeterminate';
        }
        return {
            radiusM: R,
            azimuth,
            cardinal: cardinal(azimuth),
            slopePct,
            slopeDeg: Math.atan(slopeRatio) / DEG,
            r2: fit.r2,
            nSamples: fit.n,
            reliefM: fit.relief,
            resolutionM,
            subPixel,
            belowNoiseFloor,
            usable,
            reason
        };
    });
    const agreement = agreementOf(results, o);
    // lead with the finest usable radius — the responder is standing there
    const usableList = results.filter(r => r.usable);
    const primary = usableList.length ? usableList[0] : null;
    const finestUsableM = usableList.length
        ? Math.min.apply(null, usableList.map(r => r.radiusM))
        : null;
    const ditchScaleResolved = finestUsableM != null && finestUsableM <= o.ditchScaleM;
    if (results.some(r => r.subPixel)) {
        notes.push('One or more radii are finer than the DEM here; they were excluded from the agreement check.');
    }
    if (!primary) {
        notes.push('No radius produced a defensible direction at this point.');
    }
    if (primary && !ditchScaleResolved) {
        const res = primary.resolutionM;
        notes.push('Ditch scale not resolved here: the finest usable radius is ' + finestUsableM +
            ' m' + (res != null ? ' (DEM is ' + res.toFixed(1) + ' m)' : '') +
            '. A ditch, shoulder or crown could still control the first few metres, ' +
            'and nothing sampled here would see it.');
    }
    if (agreement.level === 'DIVERGENT') {
        notes.push('Micro-topography dominates — likely a ditch, rut, berm or ballast shoulder. There is no single answer here.');
    }
    const lowR2 = usableList.filter(r => r.r2 != null && r.r2 < 0.5);
    if (lowR2.length) {
        notes.push('Poor plane fit at ' + lowR2.map(r => r.radiusM + ' m').join(', ') +
            ' — the ground here is not planar.');
    }
    return {
        lat,
        lon,
        centerElevM,
        radii: results,
        agreement,
        primary,
        ditchScaleResolved,
        finestUsableM,
        notes
    };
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

/***/ "esri/core/reactiveUtils"
/*!******************************************!*\
  !*** external "esri/core/reactiveUtils" ***!
  \******************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_core_reactiveUtils__;

/***/ },

/***/ "esri/geometry/Point"
/*!**************************************!*\
  !*** external "esri/geometry/Point" ***!
  \**************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_geometry_Point__;

/***/ },

/***/ "esri/geometry/Polyline"
/*!*****************************************!*\
  !*** external "esri/geometry/Polyline" ***!
  \*****************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_geometry_Polyline__;

/***/ },

/***/ "esri/layers/GraphicsLayer"
/*!********************************************!*\
  !*** external "esri/layers/GraphicsLayer" ***!
  \********************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_esri_layers_GraphicsLayer__;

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
/*!*********************************************************************!*\
  !*** ./your-extensions/widgets/downgradient/src/runtime/widget.tsx ***!
  \*********************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "@emotion/react/jsx-runtime");
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var widgets_shared_code_map_view__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! widgets/shared-code/map-view */ "widgets/shared-code/map-view");
/* harmony import */ var esri_layers_GraphicsLayer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! esri/layers/GraphicsLayer */ "esri/layers/GraphicsLayer");
/* harmony import */ var esri_Graphic__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! esri/Graphic */ "esri/Graphic");
/* harmony import */ var esri_geometry_Point__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! esri/geometry/Point */ "esri/geometry/Point");
/* harmony import */ var esri_geometry_Polyline__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! esri/geometry/Polyline */ "esri/geometry/Polyline");
/* harmony import */ var esri_core_reactiveUtils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! esri/core/reactiveUtils */ "esri/core/reactiveUtils");
/* harmony import */ var _gradient__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../gradient */ "./your-extensions/widgets/downgradient/src/gradient.ts");
/* harmony import */ var _elevation__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../elevation */ "./your-extensions/widgets/downgradient/src/elevation.ts");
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
 * Downgradient Direction widget — runtime.
 *
 * Click a release point on the ground: the widget samples the USGS 3DEP DEM on
 * concentric rings, fits a plane at each radius, and draws the steepest-descent
 * direction. The three radii are compared against each other — where they
 * disagree, the terrain is telling you that micro-topography (a ditch, a berm,
 * a ballast shoulder) controls the runoff and there is no single answer.
 *
 * Ephemeral: nothing is written to any layer. Clear (or unmount) removes it all.
 */






// Accessor.watch() was REMOVED in @arcgis/core 5.0, which ExB 1.20 bundles.
// reactiveUtils is the supported replacement (same pattern as google-directions).



const { useState, useRef, useEffect, useCallback } = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React;
// WRI 2025 brand — Rapids Gray panels, Mayday Crimson accent. No blue.
const RAPIDS_GRAY = '#3A3C3C';
const CRIMSON = '#EC2329';
const BADGE = {
    CONSISTENT: {
        color: '#2E7D32',
        label: 'CONSISTENT',
        blurb: 'All radii agree. The arrow is trustworthy at this scale.'
    },
    'SCALE-DEPENDENT': {
        color: '#B8791B',
        label: 'SCALE-DEPENDENT',
        blurb: 'Direction changes with the radius. Read all arrows before siting containment.'
    },
    DIVERGENT: {
        color: CRIMSON,
        label: 'DIVERGENT',
        blurb: 'Radii disagree sharply — micro-topography controls this point. There is no single answer.'
    },
    SINGLE: {
        color: '#B8791B',
        label: 'SINGLE SCALE ONLY',
        blurb: 'Only one radius was usable here, so no cross-scale check was possible.'
    },
    NONE: {
        color: '#6B6E6E',
        label: 'INDETERMINATE',
        blurb: 'No radius produced a defensible direction.'
    }
};
const M_TO_FT = 3.280839895;
/**
 * Pick the badge for a result. When no radius fine enough to see a ditch
 * survived the trust gates, "the radii agree" only means "we never looked where
 * the ditch is" — so the green CONSISTENT badge is downgraded to amber and says
 * so. Warning states are already warnings and pass through unchanged.
 */
function badgeFor(res) {
    const base = BADGE[res.agreement.level] || BADGE.NONE;
    if (res.ditchScaleResolved)
        return base;
    if (res.agreement.level === 'CONSISTENT') {
        return {
            color: '#B8791B',
            label: 'CONSISTENT — LANDFORM ONLY',
            blurb: 'The radii that ran agree, but none was fine enough to see a ditch, ' +
                'shoulder or crown here. Those control the first few metres and were not sampled.'
        };
    }
    if (res.agreement.level === 'SINGLE') {
        return {
            color: '#B8791B',
            label: 'LANDFORM SCALE ONLY',
            blurb: 'One usable radius, and it is too coarse to see a ditch or shoulder. ' +
                'Treat this as the landform trend, not the path off the prism.'
        };
    }
    return base;
}
const Widget = (props) => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    const c = props.config;
    // shared map binding — warns when useMapWidgetIds names a map that is not on this page
    const { jmv, binding: mapBinding, warning: mapWarning } = (0,widgets_shared_code_map_view__WEBPACK_IMPORTED_MODULE_2__.useMapView)(props);
    const [arming, setArming] = useState(false);
    const [busy, setBusy] = useState(false);
    const [status, setStatus] = useState('Click "Set release point", then click the map.');
    const [result, setResult] = useState(null);
    const [err, setErr] = useState(null);
    const [units, setUnits] = useState(c.units || 'imperial');
    const resultRef = useRef(null);
    const layerRef = useRef(null);
    const clickRef = useRef(null);
    const abortRef = useRef(null);
    const armingRef = useRef(false);
    armingRef.current = arming;
    const radii = (((_a = c.radiiM) === null || _a === void 0 ? void 0 : _a.asMutable) ? c.radiiM.asMutable() : c.radiiM) || [5, 15, 50];
    const opts = {
        flatPct: (_b = c.flatPct) !== null && _b !== void 0 ? _b : 1.0,
        noiseFactor: (_c = c.noiseFactor) !== null && _c !== void 0 ? _c : 3,
        minDemPixelsAcross: (_d = c.minDemPixelsAcross) !== null && _d !== void 0 ? _d : 2,
        ditchScaleM: (_e = c.ditchScaleM) !== null && _e !== void 0 ? _e : 10,
        consistentDeg: (_f = c.consistentDeg) !== null && _f !== void 0 ? _f : 15,
        scaleDependentDeg: (_g = c.scaleDependentDeg) !== null && _g !== void 0 ? _g : 45
    };
    const ensureLayer = useCallback((view) => {
        if (!layerRef.current) {
            layerRef.current = new esri_layers_GraphicsLayer__WEBPACK_IMPORTED_MODULE_3__["default"]({ listMode: 'hide', title: 'Downgradient' });
            view.map.add(layerRef.current);
        }
        return layerRef.current;
    }, []);
    const clearGraphics = useCallback(() => {
        var _a;
        (_a = layerRef.current) === null || _a === void 0 ? void 0 : _a.removeAll();
    }, []);
    /** Draw the click marker plus one arrow per usable radius. */
    const draw = useCallback((view, res) => {
        var _a;
        const layer = ensureLayer(view);
        layer.removeAll();
        layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_4__["default"]({
            geometry: new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_5__["default"]({ longitude: res.lon, latitude: res.lat }),
            symbol: {
                type: 'simple-marker',
                style: 'circle',
                size: 9,
                color: [236, 35, 41, 0.9],
                outline: { color: [255, 255, 255, 0.95], width: 1.5 }
            }
        }));
        const allUsable = res.radii.filter(r => r.usable && r.azimuth != null);
        if (!allUsable.length)
            return;
        // CONSISTENT means the radii agree, so one arrow IS the answer — stacking
        // three identical arrowheads just clutters it. Disagreement shows all of them.
        const usable = res.agreement.level === 'CONSISTENT' && res.primary
            ? [res.primary]
            : allUsable;
        const badge = badgeFor(res);
        const rgb = hexToRgb(badge.color);
        const maxR = Math.max(...usable.map(r => r.radiusM));
        // Size the arrow in SCREEN PIXELS, not fixed ground metres: a 60 m arrow is
        // an invisible smudge at z13 and a spike off the screen at z19. view.resolution
        // is in Web Mercator units, which overstate ground distance by 1/cos(lat).
        const mPerPx = (view.resolution || 1) * Math.cos(res.lat * Math.PI / 180);
        const baseLen = ((_a = c.arrowLengthPx) !== null && _a !== void 0 ? _a : 78) * mPerPx;
        const { mLat, mLon } = (0,_gradient__WEBPACK_IMPORTED_MODULE_8__.mPerDeg)(res.lat);
        const showLabels = usable.length > 1 && res.agreement.level !== 'CONSISTENT';
        // finest radius drawn last so it sits on top
        const ordered = usable.slice().sort((a, b) => b.radiusM - a.radiusM);
        for (const r of ordered) {
            // arrow length encodes the radius it came from (floor keeps the finest visible)
            const frac = Math.max(0.4, r.radiusM / maxR);
            const len = baseLen * frac;
            const az = r.azimuth * Math.PI / 180;
            const dE = len * Math.sin(az);
            const dN = len * Math.cos(az);
            const lon1 = res.lon + dE / mLon;
            const lat1 = res.lat + dN / mLat;
            const width = r.radiusM === maxR ? 2 : usable.length > 2 && r === ordered[1] ? 3 : 4;
            layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_4__["default"]({
                geometry: new esri_geometry_Polyline__WEBPACK_IMPORTED_MODULE_6__["default"]({
                    paths: [[[res.lon, res.lat], [lon1, lat1]]],
                    spatialReference: { wkid: 4326 }
                }),
                symbol: {
                    type: 'simple-line',
                    color: [rgb[0], rgb[1], rgb[2], 0.95],
                    width,
                    cap: 'butt'
                }
            }));
            layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_4__["default"]({
                geometry: new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_5__["default"]({ longitude: lon1, latitude: lat1 }),
                symbol: {
                    type: 'simple-marker',
                    style: 'triangle',
                    size: 11 + width,
                    angle: r.azimuth, // clockwise from north, matches our azimuth
                    color: [rgb[0], rgb[1], rgb[2], 0.95],
                    outline: { color: [255, 255, 255, 0.9], width: 1 }
                }
            }));
            if (showLabels) {
                layer.add(new esri_Graphic__WEBPACK_IMPORTED_MODULE_4__["default"]({
                    geometry: new esri_geometry_Point__WEBPACK_IMPORTED_MODULE_5__["default"]({ longitude: lon1, latitude: lat1 }),
                    symbol: {
                        type: 'text',
                        text: r.radiusM + ' m',
                        color: '#ffffff',
                        haloColor: RAPIDS_GRAY,
                        haloSize: 2,
                        font: { size: 10, weight: 'bold' },
                        yoffset: -16
                    }
                }));
            }
        }
    }, [c.arrowLengthPx, ensureLayer]);
    const runAt = useCallback((view, lat, lon) => __awaiter(void 0, void 0, void 0, function* () {
        var _a, _b;
        // abort any in-flight sampling — rapid clicking must not race
        (_a = abortRef.current) === null || _a === void 0 ? void 0 : _a.abort();
        const ac = new AbortController();
        abortRef.current = ac;
        setBusy(true);
        setErr(null);
        setStatus('Sampling elevation…');
        try {
            const plan = (0,_gradient__WEBPACK_IMPORTED_MODULE_8__.ringPlan)(lat, lon, radii, (_b = c.samplesPerRing) !== null && _b !== void 0 ? _b : 16);
            const { values, resolutions, answered } = yield (0,_elevation__WEBPACK_IMPORTED_MODULE_9__.sampleElevations)(plan.points, {
                serviceUrl: c.elevationServiceUrl,
                signal: ac.signal
            });
            if (ac.signal.aborted)
                return;
            if (!answered) {
                clearGraphics();
                resultRef.current = null;
                setResult(null);
                setStatus('');
                setErr('No elevation data at this point — outside DEM coverage (3DEP covers North America).');
                return;
            }
            const res = (0,_gradient__WEBPACK_IMPORTED_MODULE_8__.analyze)(lat, lon, plan, values, resolutions, opts);
            resultRef.current = res;
            setResult(res);
            draw(view, res);
            setStatus('');
        }
        catch (e) {
            if ((e === null || e === void 0 ? void 0 : e.name) === 'AbortError')
                return;
            clearGraphics();
            resultRef.current = null;
            setResult(null);
            setStatus('');
            setErr((e === null || e === void 0 ? void 0 : e.message) || String(e));
        }
        finally {
            if (abortRef.current === ac) {
                abortRef.current = null;
                setBusy(false);
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }), [radii.join(','), c.samplesPerRing, c.elevationServiceUrl, draw, clearGraphics,
        opts.flatPct, opts.noiseFactor, opts.minDemPixelsAcross, opts.ditchScaleM,
        opts.consistentDeg, opts.scaleDependentDeg]);
    // map click wiring — one handler, removed on unmount / view change
    useEffect(() => {
        if (!(jmv === null || jmv === void 0 ? void 0 : jmv.view))
            return;
        const handle = jmv.view.on('click', (evt) => {
            var _a, _b;
            if (!armingRef.current)
                return;
            evt.stopPropagation();
            setArming(false);
            const pt = evt.mapPoint;
            if (!pt)
                return;
            const lat = (_a = pt.latitude) !== null && _a !== void 0 ? _a : pt.y;
            const lon = (_b = pt.longitude) !== null && _b !== void 0 ? _b : pt.x;
            void runAt(jmv.view, lat, lon);
        });
        clickRef.current = handle;
        return () => {
            handle.remove();
            clickRef.current = null;
        };
    }, [jmv, runAt]);
    // arrows are sized in screen pixels, so zooming must rebuild them
    useEffect(() => {
        if (!(jmv === null || jmv === void 0 ? void 0 : jmv.view))
            return;
        let timer = null;
        const h = (0,esri_core_reactiveUtils__WEBPACK_IMPORTED_MODULE_7__.watch)(() => jmv.view.resolution, () => {
            if (!resultRef.current)
                return;
            clearTimeout(timer);
            timer = setTimeout(() => {
                if (resultRef.current)
                    draw(jmv.view, resultRef.current);
            }, 120);
        });
        return () => { clearTimeout(timer); h.remove(); };
    }, [jmv, draw]);
    // teardown: abort I/O, drop the graphics layer
    useEffect(() => {
        return () => {
            var _a, _b, _c, _d, _e, _f, _g;
            (_a = abortRef.current) === null || _a === void 0 ? void 0 : _a.abort();
            (_b = clickRef.current) === null || _b === void 0 ? void 0 : _b.remove();
            const layer = layerRef.current;
            if (layer) {
                try {
                    layer.removeAll();
                    (_d = (_c = layer.map) === null || _c === void 0 ? void 0 : _c.remove) === null || _d === void 0 ? void 0 : _d.call(_c, layer);
                    (_f = (_e = jmv === null || jmv === void 0 ? void 0 : jmv.view) === null || _e === void 0 ? void 0 : _e.map) === null || _f === void 0 ? void 0 : _f.remove(layer);
                    (_g = layer.destroy) === null || _g === void 0 ? void 0 : _g.call(layer);
                }
                catch (e) { /* view already gone */ }
                layerRef.current = null;
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const onClear = () => {
        var _a;
        (_a = abortRef.current) === null || _a === void 0 ? void 0 : _a.abort();
        abortRef.current = null;
        clearGraphics();
        resultRef.current = null;
        setResult(null);
        setErr(null);
        setBusy(false);
        setArming(false);
        setStatus('Click "Set release point", then click the map.');
    };
    const imperial = units === 'imperial';
    const elev = result === null || result === void 0 ? void 0 : result.centerElevM;
    const badge = result ? badgeFor(result) : null;
    const primary = result === null || result === void 0 ? void 0 : result.primary;
    const srcRes = (_j = (_h = result === null || result === void 0 ? void 0 : result.radii.find(r => r.resolutionM != null)) === null || _h === void 0 ? void 0 : _h.resolutionM) !== null && _j !== void 0 ? _j : null;
    return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "jimu-widget", style: { padding: 10, overflow: 'auto', fontSize: 13, color: '#e9eaea', background: RAPIDS_GRAY, height: '100%' }, children: [mapBinding, mapWarning, (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { display: 'flex', gap: 6, marginBottom: 8 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { onClick: () => { setArming(a => !a); }, disabled: !jmv || busy, style: {
                            flex: 1, padding: '7px 10px', cursor: 'pointer', borderRadius: 3,
                            border: '1px solid ' + (arming ? CRIMSON : '#8b8f8f'),
                            background: arming ? CRIMSON : 'transparent',
                            color: '#fff', fontWeight: 600, letterSpacing: 0.3,
                            textTransform: 'uppercase', fontSize: 11
                        }, children: arming ? 'Click the map…' : 'Set release point' }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", { onClick: onClear, style: {
                            padding: '7px 10px', cursor: 'pointer', borderRadius: 3,
                            border: '1px solid #8b8f8f', background: 'transparent', color: '#fff',
                            textTransform: 'uppercase', fontSize: 11, letterSpacing: 0.3
                        }, children: "Clear" })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8, fontSize: 11, color: '#b8bcbc' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { children: "Units" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("label", { style: { cursor: 'pointer' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", { type: "radio", checked: imperial, onChange: () => { setUnits('imperial'); } }), " ft / % grade"] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("label", { style: { cursor: 'pointer' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("input", { type: "radio", checked: !imperial, onChange: () => { setUnits('metric'); } }), " m"] })] }), !jmv && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { color: '#d9a', fontSize: 12 }, children: "No map connected \u2014 set one in the widget settings." }), busy && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { color: '#b8bcbc' }, children: "Sampling elevation\u2026" }), !busy && status && (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { color: '#b8bcbc' }, children: status }), err && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { background: '#5a1f21', border: '1px solid ' + CRIMSON, padding: 8, borderRadius: 3, marginBottom: 8 }, children: err })), result && ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: {
                            background: badge.color, color: '#fff', padding: '5px 8px', borderRadius: 3,
                            fontWeight: 700, fontSize: 11, letterSpacing: 0.5, marginBottom: 6
                        }, children: [badge.label, result.agreement.maxDiffDeg != null && result.agreement.comparedRadii.length > 1 &&
                                (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", { style: { fontWeight: 400 }, children: [" \u00B7 spread ", result.agreement.maxDiffDeg.toFixed(0), "\u00B0"] })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { fontSize: 12, color: '#c9cccc', marginBottom: 10 }, children: badge.blurb }), primary
                        ? ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { borderTop: '1px solid #555', borderBottom: '1px solid #555', padding: '8px 0', marginBottom: 8 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { fontSize: 26, fontWeight: 700, color: '#fff', lineHeight: 1.1 }, children: [primary.azimuth.toFixed(0), "\u00B0 ", (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", { style: { fontSize: 18, color: '#c9cccc' }, children: primary.cardinal })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { fontSize: 12, color: '#c9cccc', marginTop: 2 }, children: ["downgradient at ", primary.radiusM, " m \u00B7 ", primary.slopePct.toFixed(1), "% grade (", primary.slopeDeg.toFixed(1), "\u00B0)"] })] }))
                        : ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { borderTop: '1px solid #555', borderBottom: '1px solid #555', padding: '8px 0', marginBottom: 8, color: '#e0b' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { fontSize: 16, fontWeight: 700, color: '#fff' }, children: "Indeterminate" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { fontSize: 12, color: '#c9cccc' }, children: "No arrow drawn \u2014 see per-radius detail below." })] })), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("table", { style: { width: '100%', borderCollapse: 'collapse', fontSize: 12, marginBottom: 8 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("thead", { children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", { style: { color: '#9fa3a3', textAlign: 'left' }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "Radius" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "Azimuth" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "Grade" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("th", { style: { padding: '2px 4px' }, children: "R\u00B2" })] }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("tbody", { children: result.radii.map((r) => ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("tr", { style: { opacity: r.usable ? 1 : 0.45 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("td", { style: { padding: '2px 4px' }, children: [r.radiusM, " m"] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { style: { padding: '2px 4px' }, children: r.azimuth == null ? '—' : r.azimuth.toFixed(0) + '° ' + r.cardinal }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { style: { padding: '2px 4px' }, children: r.slopePct == null ? '—' : r.slopePct.toFixed(1) + '%' }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("td", { style: { padding: '2px 4px' }, children: r.r2 == null ? 'flat' : r.r2.toFixed(2) })] }, r.radiusM))) })] }), result.radii.filter(r => !r.usable && r.reason).map(r => ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { fontSize: 11, color: '#c9a', marginBottom: 3 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("b", { children: [r.radiusM, " m:"] }), " ", r.reason] }, 'why' + r.radiusM))), result.notes.map((n, i) => ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { fontSize: 11, color: '#d8b06a', marginTop: 4 }, children: n }, 'note' + i))), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { fontSize: 11, color: '#9fa3a3', marginTop: 10, lineHeight: 1.5 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { children: ["Elevation at point:", ' ', elev == null
                                        ? '—'
                                        : imperial
                                            ? (elev * M_TO_FT).toFixed(0) + ' ft (' + elev.toFixed(1) + ' m)'
                                            : elev.toFixed(1) + ' m (' + (elev * M_TO_FT).toFixed(0) + ' ft)'] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { children: ["Source: ", (0,_elevation__WEBPACK_IMPORTED_MODULE_9__.sourceLabel)(srcRes)] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { children: [result.lat.toFixed(5), ", ", result.lon.toFixed(5)] })] })] })), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: {
                    marginTop: 12, paddingTop: 8, borderTop: '1px solid #555',
                    fontSize: 10.5, color: '#a8acac', lineHeight: 1.45
                }, children: ["Surface topography only. ", (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("b", { children: "Not hydro-enforced" }), " \u2014 culverts, ditches and drains are not modelled, and the DEM is bare earth from a past flight date, so recent grading, spoil piles and berms are invisible. Screening aid for initial direction only; verify on the ground before siting containment."] })] }));
};
function hexToRgb(hex) {
    return [
        parseInt(hex.slice(1, 3), 16),
        parseInt(hex.slice(3, 5), 16),
        parseInt(hex.slice(5, 7), 16)
    ];
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Widget);
function __set_webpack_public_path__(url) { __webpack_require__.p = url; }

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9kb3duZ3JhZGllbnQvZGlzdC9ydW50aW1lL3dpZGdldC5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBOzs7Ozs7Ozs7Ozs7Ozs7R0FlRzs7Ozs7Ozs7OztBQUVJLE1BQU0saUJBQWlCLEdBQUcsT0FBTztBQUVqQyxNQUFNLHFCQUFxQixHQUNoQyxrRkFBa0Y7QUFFcEYsc0RBQXNEO0FBQ3RELE1BQU0sS0FBSyxHQUFHLEdBQUc7QUFDakIsTUFBTSxTQUFTLEdBQUcsQ0FBQztBQVdaLE1BQU0sY0FBZSxTQUFRLEtBQUs7SUFJdkMsWUFBYSxPQUFlLEVBQUUsTUFBWSxFQUFFLFlBQVksR0FBRyxLQUFLO1FBQzlELEtBQUssQ0FBQyxPQUFPLENBQUM7UUFDZCxJQUFJLENBQUMsSUFBSSxHQUFHLGdCQUFnQjtRQUM1QixJQUFJLENBQUMsTUFBTSxHQUFHLE1BQU07UUFDcEIsSUFBSSxDQUFDLFlBQVksR0FBRyxZQUFZO0lBQ2xDLENBQUM7Q0FDRjtBQUVEOzs7Ozs7OztHQVFHO0FBQ0gsU0FBUyxlQUFlLENBQUUsQ0FBTTs7SUFDOUIsSUFBSSxDQUFDLENBQUMsQ0FBQyxZQUFZLGNBQWMsQ0FBQztRQUFFLE9BQU8sS0FBSztJQUNoRCxNQUFNLElBQUksR0FBRyxPQUFDLENBQUMsTUFBTSwwQ0FBRSxJQUFJO0lBQzNCLElBQUksSUFBSSxLQUFLLEdBQUc7UUFBRSxPQUFPLEtBQUs7SUFDOUIsTUFBTSxJQUFJLEdBQUcsSUFBSSxDQUFDLFNBQVMsQ0FBQyxRQUFDLENBQUMsTUFBTSwwQ0FBRSxPQUFPLEtBQUksRUFBRSxDQUFDLEdBQUcsR0FBRyxHQUFHLENBQUMsQ0FBQyxDQUFDLE9BQU8sSUFBSSxFQUFFLENBQUM7SUFDOUUsT0FBTyxzRUFBc0UsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDO0FBQzFGLENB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O1lBQUUsSUFBSSxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO2dCQUFFLENBQUMsR0FBRyxDQUFDO1FBQ2hGLElBQUksSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxLQUFLO1lBQUUsT0FBTyxJQUFJO1FBQzFDLE1BQU0sR0FBRyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEdBQUcsR0FBRztRQUN6QyxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsRUFBRSxFQUFFLENBQUM7WUFDM0IsSUFBSSxDQUFDLEtBQUssQ0FBQztnQkFBRSxTQUFRO1lBQ3JCLE1BQU0sQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQzNCLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxFQUFFO2dCQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztRQUNwRCxDQUFDO0lBQ0gsQ0FBQztJQUNELE1BQU0sQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO0lBQzNCLE1BQU0sQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO0lBQzNCLE1BQU0sRUFBRSxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO0lBRTVCLE1BQU0sSUFBSSxHQUFHLEVBQUUsR0FBRyxDQUFDO0lBQ25CLElBQUksS0FBSyxHQUFHLENBQUMsQ0FBQztJQUFDLElBQUksS0FBSyxHQUFHLENBQUM7SUFDNUIsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLE9BQU8sQ0FBQyxNQUFNLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQztRQUN4QyxNQUFNLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDO1FBQ2QsSUFBSSxDQUFDLElBQUksSUFBSSxJQUFJLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQztZQUFFLFNBQVE7UUFDdkMsTUFBTSxDQUFDLEdBQUcsT0FBTyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDdEIsTUFBTSxFQUFFLEdBQUcsT0FBTyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7UUFDdkIsS0FBSyxJQUFJLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQyxHQUFHLENBQUMsQ0FBQyxHQUFHLElBQUksQ0FBQztRQUNoQyxNQUFNLElBQUksR0FBRyxDQUFDLEdBQUcsQ0FBQyxHQUFHLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRTtRQUNoQyxLQUFLLElBQUksQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEdBQUcsSUFBSSxDQUFDO0lBQ2xDLENBQUM7SUFDRCxtREFBbUQ7SUFDbkQsTUFBTSxFQUFFLEdBQUcsS0FBSyxHQUFHLElBQUksQ0FBQyxDQUFDLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFDLEdBQUcsS0FBSyxHQUFHLEtBQUs7SUFDbEQsT0FBTyxFQUFFLENBQUMsRUFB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QUksTUFBTSxDQUFDLEdBQUcsQ0FBQyxPQUFPLENBQUMsQ0FBQyxDQUFDLElBQU8sSUFDdkQsSUFDRixDQUNQLEVBR0QsMEVBQUssS0FBSyxFQUFFO29CQUNWLFNBQVMsRUFBRSxFQUFFLEVBQUUsVUFBVSxFQUFFLENBQUMsRUFBRSxTQUFTLEVBQUUsZ0JBQWdCO29CQUN6RCxRQUFRLEVBQUUsSUFBSSxFQUFFLEtBQUssRUFBRSxTQUFTLEVBQUUsVUFBVSxFQUFFLElBQUk7aUJBQ25ELDBDQUMwQix3R0FBeUIsbVFBSTlDLElBQ0YsQ0FDUDtBQUNILENBQUM7QUFFRCxTQUFTLFFBQVEsQ0FBRSxHQUFXO0lBQzVCLE9BQU87UUFDTCxRQUFRLENBQUMsR0FBRyxDQUFDLEtBQUssQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDO1FBQzdCLFFBQVEsQ0FBQyxHQUFHLENBQUMsS0FBSyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUM7UUFDN0IsUUFBUSxDQUFDLEdBQUcsQ0FBQyxLQUFLLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFFLEVBQUUsQ0FBQztLQUM5QjtBQUNILENBQUM7QUFFRCxpRUFBZSxNQUFNO0FBRWIsU0FBUywyQkFBMkIsQ0FBQyxHQUFHLElBQUkscUJBQXVCLEdBQUcsR0FBRyxFQUFDLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9leGItY2xpZW50Ly4veW91ci1leHRlbnNpb25zL3dpZGdldHMvZG93bmdyYWRpZW50L3NyYy9lbGV2YXRpb24udHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2Rvd25ncmFkaWVudC9zcmMvZ3JhZGllbnQudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL0dyYXBoaWNcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImVzcmkvY29yZS9yZWFjdGl2ZVV0aWxzXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL2dlb21ldHJ5L1BvaW50XCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL2dlb21ldHJ5L1BvbHlsaW5lXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJlc3JpL2xheWVycy9HcmFwaGljc0xheWVyXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWNvcmVcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L2V4dGVybmFsIHN5c3RlbSBcImppbXUtY29yZS9lbW90aW9uXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJ3aWRnZXRzL3NoYXJlZC1jb2RlL21hcC12aWV3XCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9oYXNPd25Qcm9wZXJ0eSBzaG9ydGhhbmQiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL3B1YmxpY1BhdGgiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL2ppbXUtY29yZS9saWIvc2V0LXB1YmxpYy1wYXRoLnRzIiwid2VicGFjazovL2V4Yi1jbGllbnQvLi95b3VyLWV4dGVuc2lvbnMvd2lkZ2V0cy9kb3duZ3JhZGllbnQvc3JjL3J1bnRpbWUvd2lkZ2V0LnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvKipcbiAqIGVsZXZhdGlvbi50cyDigJQgVVNHUyAzREVQIEltYWdlU2VydmVyIHNhbXBsaW5nIGNsaWVudC5cbiAqXG4gKiBTZXJ2aWNlIGZhY3RzIHZlcmlmaWVkIGxpdmUgMjAyNi0wOC0yNSAoZG8gbm90IFwib3B0aW1pc2VcIiB0aGVzZSBhd2F5KTpcbiAqXG4gKiAgLSBnZXRTYW1wbGVzIFNJTEVOVExZIFRSVU5DQVRFUyBhdCAxMDAwIHBvaW50cy4gU2VudCAyMDAwLCBnb3QgMTAwMCBiYWNrLFxuICogICAgbm8gZXJyb3IgYW5kIG5vIGZsYWcuIFdlIGNodW5rIGF0IDQwMCBhbmQgYXNzZXJ0IHRoZSByZXR1cm5lZCBjb3VudC5cbiAqICAtIGByZXNvbHV0aW9uYCBjb21lcyBiYWNrIGluIHRoZSBTT1VSQ0UgcmFzdGVyJ3MgU1IgdW5pdHMsIG5vdCB0aGUgcXVlcnkgU1I6XG4gKiAgICBkZWdyZWVzIGZvciB0aGUgYXJjLXNlY29uZCBtb3NhaWMgbWVtYmVycywgbWV0cmVzIGZvciBwcm9qZWN0ZWQgbGlkYXJcbiAqICAgIG1lbWJlcnMuIERpc2FtYmlndWF0ZWQgaW4gcmVzb2x1dGlvblRvTWV0cmVzKCkuXG4gKiAgLSBObyBtb3NhaWNSdWxlIG5lZWRlZDogc29ydEZpZWxkPVwiQmVzdFwiIC8gbW9zYWljT3BlcmF0b3I9XCJGaXJzdFwiIGFscmVhZHlcbiAqICAgIHNlcnZlIGJlc3QtYXZhaWxhYmxlIHJlc29sdXRpb24uXG4gKiAgLSBDb3ZlcmFnZSBpcyBBTEwgb2YgTm9ydGggQW1lcmljYSAoQkMsIEFCLCBNWCwgQUssIEhJKSwgbm90IENPTlVTLiBQb2ludHNcbiAqICAgIG91dHNpZGUgaXQgYXJlIHNpbXBseSBPTUlUVEVEIGZyb20gdGhlIHJlc3BvbnNlIHJhdGhlciB0aGFuIHJldHVybmVkIG51bGwsXG4gKiAgICBzbyB3ZSBwcmUtZmlsbCBieSBsb2NhdGlvbklkIGluc3RlYWQgb2YgemlwcGluZyBwb3NpdGlvbmFsbHkuXG4gKi9cblxuZXhwb3J0IGNvbnN0IEVMRVZBVElPTl9WRVJTSU9OID0gJzEuMC4wJ1xuXG5leHBvcnQgY29uc3QgREVGQVVMVF9FTEVWQVRJT05fVVJMID1cbiAgJ2h0dHBzOi8vZWxldmF0aW9uLm5hdGlvbmFsbWFwLmdvdi9hcmNnaXMvcmVzdC9zZXJ2aWNlcy8zREVQRWxldmF0aW9uL0ltYWdlU2VydmVyJ1xuXG4vKiogSGFyZCBzZXJ2aWNlIGxpbWl0IGlzIDEwMDA7IHN0YXkgd2VsbCB1bmRlciBpdC4gKi9cbmNvbnN0IENIVU5LID0gNDAwXG5jb25zdCBNQVhfVFJJRVMgPSA0XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2FtcGxlU2V0IHtcbiAgLyoqIG1ldHJlcywgYWxpZ25lZCB0byB0aGUgcG9pbnRzIGFycmF5OyBudWxsID0gTm9EYXRhIC8gb3V0c2lkZSBjb3ZlcmFnZSAqL1xuICB2YWx1ZXM6IEFycmF5PG51bWJlciB8IG51bGw+XG4gIC8qKiBlZmZlY3RpdmUgZ3JvdW5kIHNhbXBsZSBkaXN0YW5jZSBpbiBtZXRyZXMsIGFsaWduZWQgdG8gcG9pbnRzICovXG4gIHJlc29sdXRpb25zOiBBcnJheTxudW1iZXIgfCBudWxsPlxuICAvKiogaG93IG1hbnkgcG9pbnRzIHRoZSBzZXJ2aWNlIGFjdHVhbGx5IGFuc3dlcmVkICovXG4gIGFuc3dlcmVkOiBudW1iZXJcbn1cblxuZXhwb3J0IGNsYXNzIEVsZXZhdGlvbkVycm9yIGV4dGVuZHMgRXJyb3Ige1xuICBkZXRhaWw6IGFueVxuICAvKiogdHJ1ZSBmb3IgZXJyb3JzIHRoYXQgd2lsbCBuZXZlciBzdWNjZWVkIG9uIHJldHJ5ICg0eHggZnJvbSB0aGUgc2VydmljZSkgKi9cbiAgbm9uUmV0cnlhYmxlOiBib29sZWFuXG4gIGNvbnN0cnVjdG9yIChtZXNzYWdlOiBzdHJpbmcsIGRldGFpbD86IGFueSwgbm9uUmV0cnlhYmxlID0gZmFsc2UpIHtcbiAgICBzdXBlcihtZXNzYWdlKVxuICAgIHRoaXMubmFtZSA9ICdFbGV2YXRpb25FcnJvcidcbiAgICB0aGlzLmRldGFpbCA9IGRldGFpbFxuICAgIHRoaXMubm9uUmV0cnlhYmxlID0gbm9uUmV0cnlhYmxlXG4gIH1cbn1cblxuLyoqXG4gKiAzREVQIGFuc3dlcnMgYSBtdWx0aXBvaW50IHJlcXVlc3QgZGlmZmVyZW50bHkgZGVwZW5kaW5nIG9uIGhvdyBtdWNoIG9mIGl0IGlzXG4gKiBjb3ZlcmVkOlxuICogICAtIFNPTUUgcG9pbnRzIG91dHNpZGUgY292ZXJhZ2UgLT4gdGhleSBhcmUgb21pdHRlZCBmcm9tIGBzYW1wbGVzYCAoZmluZSlcbiAqICAgLSBBTEwgcG9pbnRzIG91dHNpZGUgY292ZXJhZ2UgIC0+IEhUVFAgNDAwIFwiSW52YWxpZCBvciBtaXNzaW5nIGlucHV0XG4gKiAgICAgcGFyYW1ldGVyc1wiIHdpdGggYSAvdnNpbWVtLyouYXV4LnhtbCBjbG91ZC1vcGVuIGZhaWx1cmUgaW4gZGV0YWlsc1xuICogVGhlIHNlY29uZCBjYXNlIGlzIGEgY292ZXJhZ2UgYW5zd2VyIHdlYXJpbmcgYW4gZXJyb3IgY29zdHVtZS4gUmV0cnlpbmcgaXRcbiAqIGp1c3QgYnVybnMgZm91ciByb3VuZC10cmlwcyBiZWZvcmUgZmFpbGluZy5cbiAqL1xuZnVuY3Rpb24gaXNDb3ZlcmFnZUVycm9yIChlOiBhbnkpOiBib29sZWFuIHtcbiAgaWYgKCEoZSBpbnN0YW5jZW9mIEVsZXZhdGlvbkVycm9yKSkgcmV0dXJuIGZhbHNlXG4gIGNvbnN0IGNvZGUgPSBlLmRldGFpbD8uY29kZVxuICBpZiAoY29kZSAhPT0gNDAwKSByZXR1cm4gZmFsc2VcbiAgY29uc3QgYmxvYiA9IEpTT04uc3RyaW5naWZ5KGUuZGV0YWlsPy5kZXRhaWxzIHx8ICcnKSArICcgJyArIChlLm1lc3NhZ2UgfHwgJycpXG4gIHJldHVybiAvSW52YWxpZCBvciBtaXNzaW5nIGlucHV0IHBhcmFtZXRlcnN8RmFpbGVkIGNsb3VkIG9wZXJhdGlvbnxhdXhcXC54bWwvaS50ZXN0KGJsb2IpXG59XG5cbi8qKlxuICogM0RFUCByZXBvcnRzIGByZXNvbHV0aW9uYCBpbiB0aGUgc291cmNlIHJhc3RlcidzIG93biBTUiB1bml0cy4gQXJjLXNlY29uZFxuICogbWVtYmVycyBhcmUgZ2VvZ3JhcGhpYyAoZGVncmVlcywgZS5nLiA5LjI2ZS0wNSA9IDEwIG0pOyBsaWRhciBtZW1iZXJzIGFyZVxuICogcHJvamVjdGVkIChtZXRyZXMsIGUuZy4gMSkuIEFueXRoaW5nIGJlbG93IDAuMDEgbXVzdCBiZSBkZWdyZWVzIOKAlCBubyBERU0gaW5cbiAqIHRoZSBtb3NhaWMgaGFzIGEgMSBjbSBncm91bmQgc2FtcGxlIGRpc3RhbmNlLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVzb2x1dGlvblRvTWV0cmVzIChyYXc6IGFueSwgbGF0RGVnOiBudW1iZXIpOiBudW1iZXIgfCBudWxsIHtcbiAgY29uc3QgciA9IHR5cGVvZiByYXcgPT09ICdudW1iZXInID8gcmF3IDogcGFyc2VGbG9hdChyYXcpXG4gIGlmICghaXNGaW5pdGUocikgfHwgciA8PSAwKSByZXR1cm4gbnVsbFxuICBpZiAociA8IDAuMDEpIHtcbiAgICAvLyBkZWdyZWVzIC0+IG1ldHJlcywgbGF0aXR1ZGUtY29ycmVjdGVkIG9uIHRoZSBsb25naXR1ZGUgYXhpc1xuICAgIGNvbnN0IG1QZXJEZWdMYXQgPSAxMTExMzIuOTIgLSA1NTkuODIgKiBNYXRoLmNvcygyICogbGF0RGVnICogTWF0aC5QSSAvIDE4MClcbiAgICByZXR1cm4gciAqIG1QZXJEZWdMYXRcbiAgfVxuICByZXR1cm4gclxufVxuXG5jb25zdCBzbGVlcCA9IGFzeW5jIChtczogbnVtYmVyKSA9PiBhd2FpdCBuZXcgUHJvbWlzZShyZXNvbHZlID0+IHNldFRpbWVvdXQocmVzb2x2ZSwgbXMpKVxuXG5hc3luYyBmdW5jdGlvbiBwb3N0SnNvbiAodXJsOiBzdHJpbmcsIHBhcmFtczogUmVjb3JkPHN0cmluZywgc3RyaW5nPiwgc2lnbmFsPzogQWJvcnRTaWduYWwpOiBQcm9taXNlPGFueT4ge1xuICBsZXQgbGFzdDogYW55ID0gbnVsbFxuICBmb3IgKGxldCBhdHRlbXB0ID0gMDsgYXR0ZW1wdCA8IE1BWF9UUklFUzsgYXR0ZW1wdCsrKSB7XG4gICAgaWYgKHNpZ25hbD8uYWJvcnRlZCkgdGhyb3cgbmV3IERPTUV4Y2VwdGlvbignQWJvcnRlZCcsICdBYm9ydEVycm9yJylcbiAgICB0cnkge1xuICAgICAgY29uc3QgYm9keSA9IG5ldyBVUkxTZWFyY2hQYXJhbXMocGFyYW1zKS50b1N0cmluZygpXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaCh1cmwsIHtcbiAgICAgICAgbWV0aG9kOiAnUE9TVCcsXG4gICAgICAgIGJvZHksXG4gICAgICAgIGhlYWRlcnM6IHsgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi94LXd3dy1mb3JtLXVybGVuY29kZWQnIH0sXG4gICAgICAgIHNpZ25hbFxuICAgICAgfSlcbiAgICAgIGlmICghcmVzLm9rKSB0aHJvdyBuZXcgRWxldmF0aW9uRXJyb3IoJ0VsZXZhdGlvbiBzZXJ2aWNlIHJldHVybmVkIEhUVFAgJyArIHJlcy5zdGF0dXMpXG4gICAgICBjb25zdCB0ZXh0ID0gYXdhaXQgcmVzLnRleHQoKVxuICAgICAgbGV0IGpzb246IGFueVxuICAgICAgdHJ5IHtcbiAgICAgICAganNvbiA9IEpTT04ucGFyc2UodGV4dClcbiAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgLy8gQXJjR0lTIG9jY2FzaW9uYWxseSBhbnN3ZXJzIHdpdGggYW4gSFRNTCBlcnJvciBwYWdlXG4gICAgICAgIHRocm93IG5ldyBFbGV2YXRpb25FcnJvcignRWxldmF0aW9uIHNlcnZpY2UgcmV0dXJuZWQgYSBtYWxmb3JtZWQgcmVzcG9uc2UnKVxuICAgICAgfVxuICAgICAgaWYgKGpzb24gJiYganNvbi5lcnJvcikge1xuICAgICAgICBjb25zdCBjb2RlID0ganNvbi5lcnJvci5jb2RlXG4gICAgICAgIGNvbnN0IGZhdGFsID0gdHlwZW9mIGNvZGUgPT09ICdudW1iZXInICYmIGNvZGUgPj0gNDAwICYmIGNvZGUgPCA1MDBcbiAgICAgICAgdGhyb3cgbmV3IEVsZXZhdGlvbkVycm9yKGpzb24uZXJyb3IubWVzc2FnZSB8fCAnRWxldmF0aW9uIHNlcnZpY2UgZXJyb3InLCBqc29uLmVycm9yLCBmYXRhbClcbiAgICAgIH1cbiAgICAgIHJldHVybiBqc29uXG4gICAgfSBjYXRjaCAoZTogYW55KSB7XG4gICAgICBpZiAoZT8ubmFtZSA9PT0gJ0Fib3J0RXJyb3InKSB0aHJvdyBlXG4gICAgICAvLyBhIDR4eCBpcyBkZXRlcm1pbmlzdGljIOKAlCByZXRyeWluZyBpdCBqdXN0IGJ1cm5zIHJvdW5kLXRyaXBzXG4gICAgICBpZiAoZSBpbnN0YW5jZW9mIEVsZXZhdGlvbkVycm9yICYmIGUubm9uUmV0cnlhYmxlKSB0aHJvdyBlXG4gICAgICBsYXN0ID0gZVxuICAgICAgaWYgKGF0dGVtcHQgPCBNQVhfVFJJRVMgLSAxKSBhd2FpdCBzbGVlcCg5MDAgKiAoYXR0ZW1wdCArIDEpKVxuICAgIH1cbiAgfVxuICB0aHJvdyBuZXcgRWxldmF0aW9uRXJyb3IoXG4gICAgJ0VsZXZhdGlvbiBzZXJ2aWNlIHVucmVhY2hhYmxlIGFmdGVyICcgKyBNQVhfVFJJRVMgKyAnIGF0dGVtcHRzOiAnICsgKGxhc3Q/Lm1lc3NhZ2UgfHwgbGFzdCksXG4gICAgbGFzdFxuICApXG59XG5cbi8qKlxuICogU2FtcGxlIHRoZSBERU0gYXQgYSBsaXN0IG9mIFtsb24sIGxhdF0gcG9pbnRzLlxuICogTmV2ZXIgdGhyb3dzIGZvciBOb0RhdGEg4oCUIHRob3NlIGNvbWUgYmFjayBhcyBudWxscyBpbiBgdmFsdWVzYC5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhbXBsZUVsZXZhdGlvbnMgKFxuICBwb2ludHM6IEFycmF5PFtudW1iZXIsIG51bWJlcl0+LFxuICBvcHRzPzogeyBzZXJ2aWNlVXJsPzogc3RyaW5nLCBzaWduYWw/OiBBYm9ydFNpZ25hbCB9XG4pOiBQcm9taXNlPFNhbXBsZVNldD4ge1xuICBjb25zdCBiYXNlID0gKG9wdHM/LnNlcnZpY2VVcmwgfHwgREVGQVVMVF9FTEVWQVRJT05fVVJMKS5yZXBsYWNlKC9cXC8rJC8sICcnKVxuICBjb25zdCB1cmwgPSBiYXNlICsgJy9nZXRTYW1wbGVzJ1xuICBjb25zdCB2YWx1ZXM6IEFycmF5PG51bWJlciB8IG51bGw+ID0gbmV3IEFycmF5KHBvaW50cy5sZW5ndGgpLmZpbGwobnVsbClcbiAgY29uc3QgcmVzb2x1dGlvbnM6IEFycmF5PG51bWJlciB8IG51bGw+ID0gbmV3IEFycmF5KHBvaW50cy5sZW5ndGgpLmZpbGwobnVsbClcbiAgbGV0IGFuc3dlcmVkID0gMFxuXG4gIGZvciAobGV0IGkwID0gMDsgaTAgPCBwb2ludHMubGVuZ3RoOyBpMCArPSBDSFVOSykge1xuICAgIGNvbnN0IGNodW5rID0gcG9pbnRzLnNsaWNlKGkwLCBpMCArIENIVU5LKVxuICAgIGxldCBqc29uOiBhbnlcbiAgICB0cnkge1xuICAgICAganNvbiA9IGF3YWl0IHBvc3RKc29uKHVybCwge1xuICAgICAgICBnZW9tZXRyeTogSlNPTi5zdHJpbmdpZnkoeyBwb2ludHM6IGNodW5rLCBzcGF0aWFsUmVmZXJlbmNlOiB7IHdraWQ6IDQzMjYgfSB9KSxcbiAgICAgICAgZ2VvbWV0cnlUeXBlOiAnZXNyaUdlb21ldHJ5TXVsdGlwb2ludCcsXG4gICAgICAgIHJldHVybkZpcnN0VmFsdWVPbmx5OiAndHJ1ZScsXG4gICAgICAgIGludGVycG9sYXRpb246ICdSU1BfQmlsaW5lYXJJbnRlcnBvbGF0aW9uJyxcbiAgICAgICAgZjogJ2pzb24nXG4gICAgICB9LCBvcHRzPy5zaWduYWwpXG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgLy8gd2hvbGUgY2h1bmsgb3V0c2lkZSBERU0gY292ZXJhZ2U6IGxlYXZlIGl0cyBzbG90cyBudWxsIGFuZCBjYXJyeSBvbixcbiAgICAgIC8vIHNvIGEgcGFydGx5LWNvdmVyZWQgcmVxdWVzdCBzdGlsbCByZXR1cm5zIHdoYXQgaXQgY2FuXG4gICAgICBpZiAoaXNDb3ZlcmFnZUVycm9yKGUpKSBjb250aW51ZVxuICAgICAgdGhyb3cgZVxuICAgIH1cblxuICAgIGNvbnN0IHNhbXBsZXMgPSBBcnJheS5pc0FycmF5KGpzb24/LnNhbXBsZXMpID8ganNvbi5zYW1wbGVzIDogW11cbiAgICBpZiAoc2FtcGxlcy5sZW5ndGggPiBjaHVuay5sZW5ndGgpIHtcbiAgICAgIHRocm93IG5ldyBFbGV2YXRpb25FcnJvcignRWxldmF0aW9uIHNlcnZpY2UgcmV0dXJuZWQgbW9yZSBzYW1wbGVzIHRoYW4gcmVxdWVzdGVkJylcbiAgICB9XG4gICAgZm9yIChjb25zdCBzIG9mIHNhbXBsZXMpIHtcbiAgICAgIGNvbnN0IGlkID0gcz8ubG9jYXRpb25JZFxuICAgICAgaWYgKHR5cGVvZiBpZCAhPT0gJ251bWJlcicgfHwgaWQgPCAwIHx8IGlkID49IGNodW5rLmxlbmd0aCkgY29udGludWVcbiAgICAgIGNvbnN0IHYgPSBwYXJzZUZsb2F0KHMudmFsdWUpXG4gICAgICBpZiAoIWlzRmluaXRlKHYpKSBjb250aW51ZVxuICAgICAgY29uc3QgaWR4ID0gaTAgKyBpZFxuICAgICAgdmFsdWVzW2lkeF0gPSB2XG4gICAgICByZXNvbHV0aW9uc1tpZHhdID0gcmVzb2x1dGlvblRvTWV0cmVzKHMucmVzb2x1dGlvbiwgcG9pbnRzW2lkeF1bMV0pXG4gICAgICBhbnN3ZXJlZCsrXG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHsgdmFsdWVzLCByZXNvbHV0aW9ucywgYW5zd2VyZWQgfVxufVxuXG4vKiogSHVtYW4gbGFiZWwgZm9yIHRoZSBERU0gYmVoaW5kIGEgcG9pbnQsIGUuZy4gXCIzREVQIDEgbSBsaWRhclwiLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNvdXJjZUxhYmVsIChyZXNNOiBudW1iZXIgfCBudWxsKTogc3RyaW5nIHtcbiAgaWYgKHJlc00gPT0gbnVsbCkgcmV0dXJuICdubyBjb3ZlcmFnZSdcbiAgaWYgKHJlc00gPD0gMS41KSByZXR1cm4gJzNERVAgJyArIHJlc00udG9GaXhlZCgwKSArICcgbSBsaWRhcidcbiAgaWYgKHJlc00gPD0gMTIpIHJldHVybiAnM0RFUCAxLzMgYXJjLXNlY29uZCAoficgKyByZXNNLnRvRml4ZWQoMCkgKyAnIG0pJ1xuICBpZiAocmVzTSA8PSA0MCkgcmV0dXJuICczREVQIDEgYXJjLXNlY29uZCAoficgKyByZXNNLnRvRml4ZWQoMCkgKyAnIG0pJ1xuICByZXR1cm4gJzNERVAgficgKyByZXNNLnRvRml4ZWQoMCkgKyAnIG0nXG59XG4iLCIvKipcclxuICogZ3JhZGllbnQudHMg4oCUIGRvd25ncmFkaWVudCBkaXJlY3Rpb24gZnJvbSBhIERFTSBwb2ludCBzYW1wbGUgc2V0LlxyXG4gKlxyXG4gKiBQVVJFLiBObyBBcmNHSVMgaW1wb3J0cywgbm8gZmV0Y2gsIG5vIERPTS4gVGFrZXMgZWxldmF0aW9ucywgcmV0dXJucyBudW1iZXJzLlxyXG4gKiBSdW5zIHVubW9kaWZpZWQgaW4gTm9kZSAoc2VlIHRlc3QtZ3JhZGllbnQubWpzKSBhbmQgaXMgcG9ydGFibGUgdG8gYXJjcHkgaWYgYVxyXG4gKiBwcmVjb21wdXRlIHBhdGggaXMgZXZlciBidWlsdC5cclxuICpcclxuICogTWV0aG9kIChsZWFzdC1zcXVhcmVzIHBsYW5lIGZpdCBvdmVyIG1ldHJpYyBvZmZzZXRzKTpcclxuICogICB6ID0gYSpFICsgYipOICsgYyAgIC0+ICAgc3RlZXBlc3QgREVTQ0VOVCB2ZWN0b3IgPSAoLWEsIC1iKVxyXG4gKiAgIGF6aW11dGggPSBhdGFuMigtYSwgLWIpLCAwID0gdHJ1ZSBub3J0aCwgY2xvY2t3aXNlXHJcbiAqXHJcbiAqIFZlcmlmaWVkIDIwMjYtMDgtMjUgYWdhaW5zdCBsaXZlIFVTR1MgM0RFUCBvdmVyIHRoZSBCTlNGIEdhbGxhdGluIGNvcnJpZG9yLlxyXG4gKi9cclxuXHJcbmV4cG9ydCBjb25zdCBHUkFESUVOVF9WRVJTSU9OID0gJzEuMC4wJ1xyXG5cclxuZXhwb3J0IGludGVyZmFjZSBPZmZzZXQgeyBlOiBudW1iZXIsIG46IG51bWJlciB9XHJcblxyXG5leHBvcnQgaW50ZXJmYWNlIFJpbmdQbGFuIHtcclxuICAvKiogW2xvbiwgbGF0XSBwYWlyczsgaW5kZXggMCBpcyB0aGUgY2VudHJlLCB0aGVuIHJhZGlpWzBdIHJpbmcsIHJhZGlpWzFdIHJpbmcsIC4uLiAqL1xyXG4gIHBvaW50czogQXJyYXk8W251bWJlciwgbnVtYmVyXT5cclxuICBvZmZzZXRzOiBPZmZzZXRbXVxyXG4gIHJhZGlpOiBudW1iZXJbXVxyXG4gIGs6IG51bWJlclxyXG59XHJcblxyXG5leHBvcnQgdHlwZSBUcnVzdCA9ICdDT05TSVNURU5UJyB8ICdTQ0FMRS1ERVBFTkRFTlQnIHwgJ0RJVkVSR0VOVCcgfCAnU0lOR0xFJyB8ICdOT05FJ1xyXG5cclxuZXhwb3J0IGludGVyZmFjZSBSYWRpdXNSZXN1bHQge1xyXG4gIHJhZGl1c006IG51bWJlclxyXG4gIGF6aW11dGg6IG51bWJlciB8IG51bGxcclxuICBjYXJkaW5hbDogc3RyaW5nIHwgbnVsbFxyXG4gIHNsb3BlUGN0OiBudW1iZXIgfCBudWxsXHJcbiAgc2xvcGVEZWc6IG51bWJlciB8IG51bGxcclxuICByMjogbnVtYmVyIHwgbnVsbFxyXG4gIG5TYW1wbGVzOiBudW1iZXJcclxuICByZWxpZWZNOiBudW1iZXIgfCBudWxsXHJcbiAgcmVzb2x1dGlvbk06IG51bWJlciB8IG51bGxcclxuICAvKiogcmluZyBkaWFtZXRlciBzcGFucyB0b28gZmV3IERFTSBwaXhlbHMg4oCUIGl0IHJlLXJlYWRzIGNlbGxzIHRoZSBuZXh0IHJpbmcgdXBcclxuICAgKiAgYWxyZWFkeSBjb3ZlcnMsIHNvIGl0IGlzIGEgZmFsc2Ugc2Vjb25kIG9waW5pb24gcmF0aGVyIHRoYW4gYSBiYWQgYXppbXV0aCAqL1xyXG4gIHN1YlBpeGVsOiBib29sZWFuXHJcbiAgLyoqIHRvdGFsIHJlbGllZiBhY3Jvc3MgdGhlIHJpbmcgaXMgd2l0aGluIERFTSB2ZXJ0aWNhbCBub2lzZSDigJQgYSBmaXQgdG8gbm90aGluZyAqL1xyXG4gIGJlbG93Tm9pc2VGbG9vcjogYm9vbGVhblxyXG4gIC8qKiB0cnVlIG9ubHkgaWYgdGhpcyByYWRpdXMgcHJvZHVjZWQgYSBkZWZlbnNpYmxlIGRpcmVjdGlvbiAqL1xyXG4gIHVzYWJsZTogYm9vbGVhblxyXG4gIHJlYXNvbjogc3RyaW5nIHwgbnVsbFxyXG59XHJcblxyXG5leHBvcnQgaW50ZXJmYWNlIEFncmVlbWVudFJlc3VsdCB7XHJcbiAgbGV2ZWw6IFRydXN0XHJcbiAgbWF4RGlmZkRlZzogbnVtYmVyIHwgbnVsbFxyXG4gIC8qKiByYWRpaSAobSkgdGhhdCBjb250cmlidXRlZCB0byB0aGUgY29tcGFyaXNvbiAqL1xyXG4gIGNvbXBhcmVkUmFkaWk6IG51bWJlcltdXHJcbn1cclxuXHJcbmV4cG9ydCBpbnRlcmZhY2UgR3JhZGllbnRSZXN1bHQge1xyXG4gIGxhdDogbnVtYmVyXHJcbiAgbG9uOiBudW1iZXJcclxuICBjZW50ZXJFbGV2TTogbnVtYmVyIHwgbnVsbFxyXG4gIHJhZGlpOiBSYWRpdXNSZXN1bHRbXVxyXG4gIGFncmVlbWVudDogQWdyZWVtZW50UmVzdWx0XHJcbiAgLyoqIHRoZSByYWRpdXMgd2hvc2UgYXJyb3cgdG8gbGVhZCB3aXRoLCBvciBudWxsIHdoZW4gbm90aGluZyBpcyBkZWZlbnNpYmxlICovXHJcbiAgcHJpbWFyeTogUmFkaXVzUmVzdWx0IHwgbnVsbFxyXG4gIC8qKlxyXG4gICAqIEZhbHNlIHdoZW4gTk8gdXNhYmxlIHJhZGl1cyB3YXMgZmluZSBlbm91Z2ggdG8gc2VlIGEgZGl0Y2ggb3Igc2hvdWxkZXJcclxuICAgKiAoc2VlIEFuYWx5emVPcHRpb25zLmRpdGNoU2NhbGVNKS4gQWdyZWVtZW50IHdhcyB0aGVuIGRlY2lkZWQgcHVyZWx5IGF0XHJcbiAgICogbGFuZGZvcm0gc2NhbGUsIHNvIGEgQ09OU0lTVEVOVCByZXN1bHQgbXVzdCBiZSByZXBvcnRlZCBhcyBcImNvbnNpc3RlbnQgYXRcclxuICAgKiBsYW5kZm9ybSBzY2FsZTsgZGl0Y2ggc2NhbGUgbm90IHJlc29sdmVkXCIgcmF0aGVyIHRoYW4gcGxhaW4gYWdyZWVtZW50LlxyXG4gICAqL1xyXG4gIGRpdGNoU2NhbGVSZXNvbHZlZDogYm9vbGVhblxyXG4gIC8qKiBmaW5lc3QgcmFkaXVzIChtKSB0aGF0IHN1cnZpdmVkIHRoZSB0cnVzdCBnYXRlcywgb3IgbnVsbCAqL1xyXG4gIGZpbmVzdFVzYWJsZU06IG51bWJlciB8IG51bGxcclxuICBub3Rlczogc3RyaW5nW11cclxufVxyXG5cclxuZXhwb3J0IGludGVyZmFjZSBBbmFseXplT3B0aW9ucyB7XHJcbiAgLyoqIGJlbG93IHRoaXMsIHRoZSBncm91bmQgaXMgdHJlYXRlZCBhcyBmbGF0IGFuZCBubyBhcnJvdyBpcyBkcmF3bi4gRGVmYXVsdCAxLjAgJS4gKi9cclxuICBmbGF0UGN0PzogbnVtYmVyXHJcbiAgLyoqIG11bHRpcGxlIG9mIERFTSB2ZXJ0aWNhbCBub2lzZSB0aGUgcmluZyByZWxpZWYgbXVzdCBleGNlZWQuIERlZmF1bHQgMy4gKi9cclxuICBub2lzZUZhY3Rvcj86IG51bWJlclxyXG4gIC8qKlxyXG4gICAqIEEgcmluZyBtdXN0IHNwYW4gYXQgbGVhc3QgdGhpcyBtYW55IERFTSBwaXhlbHMgQUNST1NTIElUUyBESUFNRVRFUiAoMlIpIHRvXHJcbiAgICogY291bnQgYXMgYW4gaW5kZXBlbmRlbnQgc2FtcGxlLiBEZWZhdWx0IDIuXHJcbiAgICpcclxuICAgKiBNZWFzdXJlZCAyMDI2LTA4LTI1IG9uIDI0IGNvYXJzZS1ERU0gc2l0ZXM6IGF0IDEwIG0gcmVzb2x1dGlvbiB0aGUgNSBtIHJpbmdcclxuICAgKiAoZGlhbWV0ZXIgfjEgcHgpIHN0aWxsIHRyYWNrcyB0aGUgcmVhbCBncmFkaWVudCDigJQgYmVjYXVzZSBpdCBpcyBiaWxpbmVhclxyXG4gICAqIGludGVycG9sYXRpb24gb2YgdGhlIHNhbWUgZm91ciBjZWxscyB0aGUgMTUgbSByaW5nIHJlYWRzLiBUaGF0IGlzIGV4YWN0bHlcclxuICAgKiB0aGUgcHJvYmxlbS4gSXQgaXMgbm90IGEgc2Vjb25kIG9waW5pb24sIGJ1dCBpdCBsb29rcyBsaWtlIG9uZSwgc28gaXRcclxuICAgKiBpbmZsYXRlcyB0aGUgYWdyZWVtZW50IGJhZGdlIHRvd2FyZCBDT05TSVNURU5ULiBUaGUgMTUgbSByaW5nIChkaWFtZXRlclxyXG4gICAqIH4zIHB4KSBnZW51aW5lbHkgZGlmZmVycyBmcm9tIHRoZSA1IG0gcmluZyAobWVkaWFuIDQuNSBkZWcpIGFuZCBpcyBrZXB0LlxyXG4gICAqL1xyXG4gIG1pbkRlbVBpeGVsc0Fjcm9zcz86IG51bWJlclxyXG4gIC8qKlxyXG4gICAqIEEgcmFkaXVzIGF0IG9yIGJlbG93IHRoaXMgY291bnRzIGFzIHJlc29sdmluZyBESVRDSCBTQ0FMRS4gRGVmYXVsdCAxMCBtLlxyXG4gICAqXHJcbiAgICogQSByYWlsIGRpdGNoIG9yIGJhbGxhc3Qgc2hvdWxkZXIgaXMgMS0zIG0gd2lkZSwgc28gYSByaW5nIG9mIHJhZGl1cyA8PTEwIG1cclxuICAgKiAoPD0yMCBtIGFjcm9zcykgc3BhbnMgdGhlIHRyb3VnaCBhbmQgYm90aCBzaG91bGRlcnMgYW5kIGNhbiBhY3R1YWxseSBzZWUgaXQ7XHJcbiAgICogYSAxNSBtIHJpbmcgYXZlcmFnZXMgYWNyb3NzIHRoZSB3aG9sZSBwcmlzbSBhbmQgY2Fubm90LiBUaGlzIG1hdHRlcnMgYmVjYXVzZVxyXG4gICAqIG9uIGEgMTAgbSBERU0gZXZlcnkgc3ViLTEwIG0gcmFkaXVzIGZhaWxzIHRoZSBwaXhlbCBnYXRlLCBzbyBhZ3JlZW1lbnQgZ2V0c1xyXG4gICAqIGRlY2lkZWQgZW50aXJlbHkgYXQgbGFuZGZvcm0gc2NhbGUuIFwiVGhlIHJhZGlpIGFncmVlXCIgdGhlbiBtZWFucyBcIndlIG5ldmVyXHJcbiAgICogbG9va2VkIHdoZXJlIHRoZSBkaXRjaCBpc1wiLCB3aGljaCBpcyBhIG11Y2ggd2Vha2VyIGNsYWltIGFuZCBtdXN0IG5vdCBiZVxyXG4gICAqIHJlcG9ydGVkIGluIHRoZSBzYW1lIHdvcmRzLlxyXG4gICAqL1xyXG4gIGRpdGNoU2NhbGVNPzogbnVtYmVyXHJcbiAgLyoqIG1heCBwYWlyd2lzZSBhemltdXRoIHNwcmVhZCBmb3IgQ09OU0lTVEVOVCAvIFNDQUxFLURFUEVOREVOVC4gRGVmYXVsdCAxNSAvIDQ1LiAqL1xyXG4gIGNvbnNpc3RlbnREZWc/OiBudW1iZXJcclxuICBzY2FsZURlcGVuZGVudERlZz86IG51bWJlclxyXG59XHJcblxyXG5jb25zdCBERUZBVUxUUzogUmVxdWlyZWQ8QW5hbHl6ZU9wdGlvbnM+ID0ge1xyXG4gIGZsYXRQY3Q6IDEuMCxcclxuICBub2lzZUZhY3RvcjogMyxcclxuICBtaW5EZW1QaXhlbHNBY3Jvc3M6IDIsXHJcbiAgZGl0Y2hTY2FsZU06IDEwLFxyXG4gIGNvbnNpc3RlbnREZWc6IDE1LFxyXG4gIHNjYWxlRGVwZW5kZW50RGVnOiA0NVxyXG59XHJcblxyXG5jb25zdCBERUcgPSBNYXRoLlBJIC8gMTgwXHJcblxyXG4vKiogTGF0aXR1ZGUtY29ycmVjdGVkIG1ldHJlcyBwZXIgZGVncmVlIChXR1M4NCkuIE5ldmVyIGRvIHRoaXMgaW4gV2ViIE1lcmNhdG9yLiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gbVBlckRlZyAobGF0RGVnOiBudW1iZXIpOiB7IG1MYXQ6IG51bWJlciwgbUxvbjogbnVtYmVyIH0ge1xyXG4gIGNvbnN0IHAgPSBsYXREZWcgKiBERUdcclxuICByZXR1cm4ge1xyXG4gICAgbUxhdDogMTExMTMyLjkyIC0gNTU5LjgyICogTWF0aC5jb3MoMiAqIHApICsgMS4xNzUgKiBNYXRoLmNvcyg0ICogcCksXHJcbiAgICBtTG9uOiAxMTE0MTIuODQgKiBNYXRoLmNvcyhwKSAtIDkzLjUgKiBNYXRoLmNvcygzICogcClcclxuICB9XHJcbn1cclxuXHJcbi8qKiBDZW50cmUgcG9pbnQgKyBrIGV2ZW5seSBzcGFjZWQgYmVhcmluZ3Mgb24gZWFjaCByYWRpdXMuICovXHJcbmV4cG9ydCBmdW5jdGlvbiByaW5nUGxhbiAobGF0OiBudW1iZXIsIGxvbjogbnVtYmVyLCByYWRpaTogbnVtYmVyW10sIGsgPSAxNik6IFJpbmdQbGFuIHtcclxuICBjb25zdCB7IG1MYXQsIG1Mb24gfSA9IG1QZXJEZWcobGF0KVxyXG4gIGNvbnN0IHBvaW50czogQXJyYXk8W251bWJlciwgbnVtYmVyXT4gPSBbW2xvbiwgbGF0XV1cclxuICBjb25zdCBvZmZzZXRzOiBPZmZzZXRbXSA9IFt7IGU6IDAsIG46IDAgfV1cclxuICBmb3IgKGNvbnN0IFIgb2YgcmFkaWkpIHtcclxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgazsgaSsrKSB7XHJcbiAgICAgIGNvbnN0IHRoID0gKDIgKiBNYXRoLlBJICogaSkgLyBrXHJcbiAgICAgIGNvbnN0IGUgPSBSICogTWF0aC5zaW4odGgpXHJcbiAgICAgIGNvbnN0IG4gPSBSICogTWF0aC5jb3ModGgpXHJcbiAgICAgIHBvaW50cy5wdXNoKFtsb24gKyBlIC8gbUxvbiwgbGF0ICsgbiAvIG1MYXRdKVxyXG4gICAgICBvZmZzZXRzLnB1c2goeyBlLCBuIH0pXHJcbiAgICB9XHJcbiAgfVxyXG4gIHJldHVybiB7IHBvaW50cywgb2Zmc2V0cywgcmFkaWk6IHJhZGlpLnNsaWNlKCksIGsgfVxyXG59XHJcblxyXG4vKipcclxuICogTG9jYWwgdmVydGljYWwgbm9pc2UgKG0pIGZvciBhIERFTSBvZiB0aGUgZ2l2ZW4gZ3JvdW5kIHNhbXBsZSBkaXN0YW5jZS5cclxuICogUmVsYXRpdmUvbG9jYWwgZXJyb3IsIG5vdCBhYnNvbHV0ZSB2ZXJ0aWNhbCBhY2N1cmFjeSDigJQgd2UgY29tcGFyZSBuZWlnaGJvdXJpbmdcclxuICogY2VsbHMsIHNvIGFueSBzeXN0ZW1hdGljIGRhdHVtIG9mZnNldCBjYW5jZWxzIG91dC5cclxuICovXHJcbmV4cG9ydCBmdW5jdGlvbiB2ZXJ0aWNhbE5vaXNlTSAocmVzTTogbnVtYmVyIHwgbnVsbCk6IG51bWJlciB7XHJcbiAgaWYgKHJlc00gPT0gbnVsbCB8fCAhaXNGaW5pdGUocmVzTSkpIHJldHVybiAwLjVcclxuICBpZiAocmVzTSA8PSAxLjUpIHJldHVybiAwLjEwIC8vIDNERVAgUUwxL1FMMiBsaWRhclxyXG4gIGlmIChyZXNNIDw9IDUpIHJldHVybiAwLjMwXHJcbiAgaWYgKHJlc00gPD0gMTIpIHJldHVybiAwLjUwIC8vIDEvMyBhcmMtc2Vjb25kXHJcbiAgcmV0dXJuIDEuNTAgLy8gMSBhcmMtc2Vjb25kIGFuZCBjb2Fyc2VyXHJcbn1cclxuXHJcbmNvbnN0IENBUkQgPSBbJ04nLCAnTk5FJywgJ05FJywgJ0VORScsICdFJywgJ0VTRScsICdTRScsICdTU0UnLFxyXG4gICdTJywgJ1NTVycsICdTVycsICdXU1cnLCAnVycsICdXTlcnLCAnTlcnLCAnTk5XJ11cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBjYXJkaW5hbCAoYXo6IG51bWJlcik6IHN0cmluZyB7XHJcbiAgcmV0dXJuIENBUkRbTWF0aC5yb3VuZCgoKChheiAlIDM2MCkgKyAzNjApICUgMzYwKSAvIDIyLjUpICUgMTZdXHJcbn1cclxuXHJcbi8qKiBTbWFsbGVzdCBhYnNvbHV0ZSBkaWZmZXJlbmNlIGJldHdlZW4gdHdvIGF6aW11dGhzLCAwLi4xODAuICovXHJcbmV4cG9ydCBmdW5jdGlvbiBjaXJjRGlmZiAoYTogbnVtYmVyLCBiOiBudW1iZXIpOiBudW1iZXIge1xyXG4gIHJldHVybiBNYXRoLmFicygoKCgoYSAtIGIgKyAxODApICUgMzYwKSArIDM2MCkgJSAzNjApIC0gMTgwKVxyXG59XHJcblxyXG5pbnRlcmZhY2UgRml0IHsgYTogbnVtYmVyLCBiOiBudW1iZXIsIHIyOiBudW1iZXIgfCBudWxsLCBuOiBudW1iZXIsIHJlbGllZjogbnVtYmVyIH1cclxuXHJcbi8qKiBMZWFzdC1zcXVhcmVzIHogPSBhKkUgKyBiKk4gKyBjLiBSZXR1cm5zIG51bGwgaWYgdW5kZXItZGV0ZXJtaW5lZCBvciBzaW5ndWxhci4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIHBsYW5lRml0IChvZmZzZXRzOiBPZmZzZXRbXSwgejogQXJyYXk8bnVtYmVyIHwgbnVsbD4pOiBGaXQgfCBudWxsIHtcclxuICBsZXQgU2UgPSAwOyBsZXQgU24gPSAwOyBsZXQgU3ogPSAwXHJcbiAgbGV0IFNlZSA9IDA7IGxldCBTbm4gPSAwOyBsZXQgU2VuID0gMDsgbGV0IFNleiA9IDA7IGxldCBTbnogPSAwXHJcbiAgbGV0IG4gPSAwXHJcbiAgbGV0IHptaW4gPSBJbmZpbml0eTsgbGV0IHptYXggPSAtSW5maW5pdHlcclxuICBmb3IgKGxldCBpID0gMDsgaSA8IG9mZnNldHMubGVuZ3RoOyBpKyspIHtcclxuICAgIGNvbnN0IHYgPSB6W2ldXHJcbiAgICBpZiAodiA9PSBudWxsIHx8ICFpc0Zpbml0ZSh2KSkgY29udGludWVcclxuICAgIGNvbnN0IGUgPSBvZmZzZXRzW2ldLmVcclxuICAgIGNvbnN0IG5uID0gb2Zmc2V0c1tpXS5uXHJcbiAgICBTZSArPSBlOyBTbiArPSBubjsgU3ogKz0gdlxyXG4gICAgU2VlICs9IGUgKiBlOyBTbm4gKz0gbm4gKiBubjsgU2VuICs9IGUgKiBublxyXG4gICAgU2V6ICs9IGUgKiB2OyBTbnogKz0gbm4gKiB2XHJcbiAgICBpZiAodiA8IHptaW4pIHptaW4gPSB2XHJcbiAgICBpZiAodiA+IHptYXgpIHptYXggPSB2XHJcbiAgICBuKytcclxuICB9XHJcbiAgaWYgKG4gPCA0KSByZXR1cm4gbnVsbFxyXG5cclxuICAvLyAzeDMgYXVnbWVudGVkIHN5c3RlbSwgR2F1c3NpYW4gZWxpbWluYXRpb24gd2l0aCBwYXJ0aWFsIHBpdm90aW5nXHJcbiAgY29uc3QgTSA9IFtcclxuICAgIFtTZWUsIFNlbiwgU2UsIFNlel0sXHJcbiAgICBbU2VuLCBTbm4sIFNuLCBTbnpdLFxyXG4gICAgW1NlLCBTbiwgbiwgU3pdXHJcbiAgXVxyXG4gIGZvciAobGV0IGMgPSAwOyBjIDwgMzsgYysrKSB7XHJcbiAgICBsZXQgcCA9IGNcclxuICAgIGZvciAobGV0IHIgPSBjICsgMTsgciA8IDM7IHIrKykgaWYgKE1hdGguYWJzKE1bcl1bY10pID4gTWF0aC5hYnMoTVtwXVtjXSkpIHAgPSByXHJcbiAgICBpZiAoTWF0aC5hYnMoTVtwXVtjXSkgPCAxZS0xMikgcmV0dXJuIG51bGxcclxuICAgIGNvbnN0IHRtcCA9IE1bY107IE1bY10gPSBNW3BdOyBNW3BdID0gdG1wXHJcbiAgICBmb3IgKGxldCByID0gMDsgciA8IDM7IHIrKykge1xyXG4gICAgICBpZiAociA9PT0gYykgY29udGludWVcclxuICAgICAgY29uc3QgZiA9IE1bcl1bY10gLyBNW2NdW2NdXHJcbiAgICAgIGZvciAobGV0IGsgPSBjOyBrIDwgNDsgaysrKSBNW3JdW2tdIC09IGYgKiBNW2NdW2tdXHJcbiAgICB9XHJcbiAgfVxyXG4gIGNvbnN0IGEgPSBNWzBdWzNdIC8gTVswXVswXVxyXG4gIGNvbnN0IGIgPSBNWzFdWzNdIC8gTVsxXVsxXVxyXG4gIGNvbnN0IGMwID0gTVsyXVszXSAvIE1bMl1bMl1cclxuXHJcbiAgY29uc3QgemJhciA9IFN6IC8gblxyXG4gIGxldCBzc1RvdCA9IDA7IGxldCBzc1JlcyA9IDBcclxuICBmb3IgKGxldCBpID0gMDsgaSA8IG9mZnNldHMubGVuZ3RoOyBpKyspIHtcclxuICAgIGNvbnN0IHYgPSB6W2ldXHJcbiAgICBpZiAodiA9PSBudWxsIHx8ICFpc0Zpbml0ZSh2KSkgY29udGludWVcclxuICAgIGNvbnN0IGUgPSBvZmZzZXRzW2ldLmVcclxuICAgIGNvbnN0IG5uID0gb2Zmc2V0c1tpXS5uXHJcbiAgICBzc1RvdCArPSAodiAtIHpiYXIpICogKHYgLSB6YmFyKVxyXG4gICAgY29uc3QgcHJlZCA9IGEgKiBlICsgYiAqIG5uICsgYzBcclxuICAgIHNzUmVzICs9ICh2IC0gcHJlZCkgKiAodiAtIHByZWQpXHJcbiAgfVxyXG4gIC8vIHNzVG90IH4gMCBpcyB0aGUgZmxhdCBjYXNlLCBub3QgYSBkaXZpZGUtYnktemVyb1xyXG4gIGNvbnN0IHIyID0gc3NUb3QgPCAxZS05ID8gbnVsbCA6IDEgLSBzc1JlcyAvIHNzVG90XHJcbiAgcmV0dXJuIHsgYSwgYiwgcjIsIG4sIHJlbGllZjogem1heCAtIHptaW4gfVxyXG59XHJcblxyXG4vKiogQ2xhc3NpZnkgYWdyZWVtZW50IGFjcm9zcyB0aGUgdXNhYmxlIHJhZGlpLiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gYWdyZWVtZW50T2YgKHJlc3VsdHM6IFJhZGl1c1Jlc3VsdFtdLCBvcHRzPzogQW5hbHl6ZU9wdGlvbnMpOiBBZ3JlZW1lbnRSZXN1bHQge1xyXG4gIGNvbnN0IG8gPSB7IC4uLkRFRkFVTFRTLCAuLi4ob3B0cyB8fCB7fSkgfVxyXG4gIGNvbnN0IHVzYWJsZSA9IHJlc3VsdHMuZmlsdGVyKHIgPT4gci51c2FibGUgJiYgci5hemltdXRoICE9IG51bGwpXHJcbiAgY29uc3QgY29tcGFyZWRSYWRpaSA9IHVzYWJsZS5tYXAociA9PiByLnJhZGl1c00pXHJcbiAgaWYgKHVzYWJsZS5sZW5ndGggPT09IDApIHJldHVybiB7IGxldmVsOiAnTk9ORScsIG1heERpZmZEZWc6IG51bGwsIGNvbXBhcmVkUmFkaWkgfVxyXG4gIGlmICh1c2FibGUubGVuZ3RoID09PSAxKSByZXR1cm4geyBsZXZlbDogJ1NJTkdMRScsIG1heERpZmZEZWc6IDAsIGNvbXBhcmVkUmFkaWkgfVxyXG4gIGxldCBtYXggPSAwXHJcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCB1c2FibGUubGVuZ3RoOyBpKyspIHtcclxuICAgIGZvciAobGV0IGogPSBpICsgMTsgaiA8IHVzYWJsZS5sZW5ndGg7IGorKykge1xyXG4gICAgICBjb25zdCBkID0gY2lyY0RpZmYodXNhYmxlW2ldLmF6aW11dGggYXMgbnVtYmVyLCB1c2FibGVbal0uYXppbXV0aCBhcyBudW1iZXIpXHJcbiAgICAgIGlmIChkID4gbWF4KSBtYXggPSBkXHJcbiAgICB9XHJcbiAgfVxyXG4gIGNvbnN0IGxldmVsOiBUcnVzdCA9IG1heCA8IG8uY29uc2lzdGVudERlZ1xyXG4gICAgPyAnQ09OU0lTVEVOVCdcclxuICAgIDogbWF4IDw9IG8uc2NhbGVEZXBlbmRlbnREZWcgPyAnU0NBTEUtREVQRU5ERU5UJyA6ICdESVZFUkdFTlQnXHJcbiAgcmV0dXJuIHsgbGV2ZWwsIG1heERpZmZEZWc6IG1heCwgY29tcGFyZWRSYWRpaSB9XHJcbn1cclxuXHJcbi8qKlxyXG4gKiBGdWxsIG11bHRpLXNjYWxlIGFuYWx5c2lzLlxyXG4gKiBAcGFyYW0gZWxldmF0aW9ucyBhbGlnbmVkIHRvIHBsYW4ucG9pbnRzOyBudWxsIHdoZXJlIHRoZSBERU0gcmV0dXJuZWQgTm9EYXRhXHJcbiAqIEBwYXJhbSByZXNvbHV0aW9ucyBlZmZlY3RpdmUgREVNIGdyb3VuZCBzYW1wbGUgZGlzdGFuY2UgKG0pIHBlciBwb2ludCwgb3IgbnVsbFxyXG4gKi9cclxuZXhwb3J0IGZ1bmN0aW9uIGFuYWx5emUgKFxyXG4gIGxhdDogbnVtYmVyLCBsb246IG51bWJlciwgcGxhbjogUmluZ1BsYW4sXHJcbiAgZWxldmF0aW9uczogQXJyYXk8bnVtYmVyIHwgbnVsbD4sIHJlc29sdXRpb25zOiBBcnJheTxudW1iZXIgfCBudWxsPixcclxuICBvcHRpb25zPzogQW5hbHl6ZU9wdGlvbnNcclxuKTogR3JhZGllbnRSZXN1bHQge1xyXG4gIGNvbnN0IG8gPSB7IC4uLkRFRkFVTFRTLCAuLi4ob3B0aW9ucyB8fCB7fSkgfVxyXG4gIGNvbnN0IGsgPSBwbGFuLmtcclxuICBjb25zdCByYWRpaSA9IHBsYW4ucmFkaWlcclxuICBjb25zdCBvZmZzZXRzID0gcGxhbi5vZmZzZXRzXHJcbiAgY29uc3Qgbm90ZXM6IHN0cmluZ1tdID0gW11cclxuICBjb25zdCBjZW50ZXJFbGV2TSA9IGVsZXZhdGlvbnNbMF0gPT0gbnVsbCA/IG51bGwgOiBlbGV2YXRpb25zWzBdXHJcblxyXG4gIGNvbnN0IHJlc3VsdHM6IFJhZGl1c1Jlc3VsdFtdID0gcmFkaWkubWFwKChSLCByaSkgPT4ge1xyXG4gICAgY29uc3QgbG8gPSAxICsgcmkgKiBrXHJcbiAgICBjb25zdCBzdWJPZmYgPSBbb2Zmc2V0c1swXV0uY29uY2F0KG9mZnNldHMuc2xpY2UobG8sIGxvICsgaykpXHJcbiAgICBjb25zdCBzdWJaID0gW2VsZXZhdGlvbnNbMF1dLmNvbmNhdChlbGV2YXRpb25zLnNsaWNlKGxvLCBsbyArIGspKVxyXG4gICAgY29uc3Qgc3ViUmVzID0gW3Jlc29sdXRpb25zWzBdXS5jb25jYXQocmVzb2x1dGlvbnMuc2xpY2UobG8sIGxvICsgaykpXHJcbiAgICBjb25zdCBrbm93biA9IHN1YlJlcy5maWx0ZXIociA9PiByICE9IG51bGwgJiYgaXNGaW5pdGUociBhcyBudW1iZXIpKSBhcyBudW1iZXJbXVxyXG4gICAgY29uc3QgcmVzb2x1dGlvbk0gPSBrbm93bi5sZW5ndGggPyBNYXRoLm1heC5hcHBseShudWxsLCBrbm93bikgOiBudWxsXHJcblxyXG4gICAgY29uc3QgYmFzZTogUmFkaXVzUmVzdWx0ID0ge1xyXG4gICAgICByYWRpdXNNOiBSLFxyXG4gICAgICBhemltdXRoOiBudWxsLFxyXG4gICAgICBjYXJkaW5hbDogbnVsbCxcclxuICAgICAgc2xvcGVQY3Q6IG51bGwsXHJcbiAgICAgIHNsb3BlRGVnOiBudWxsLFxyXG4gICAgICByMjogbnVsbCxcclxuICAgICAgblNhbXBsZXM6IDAsXHJcbiAgICAgIHJlbGllZk06IG51bGwsXHJcbiAgICAgIHJlc29sdXRpb25NLFxyXG4gICAgICBzdWJQaXhlbDogZmFsc2UsXHJcbiAgICAgIGJlbG93Tm9pc2VGbG9vcjogZmFsc2UsXHJcbiAgICAgIHVzYWJsZTogZmFsc2UsXHJcbiAgICAgIHJlYXNvbjogbnVsbFxyXG4gICAgfVxyXG5cclxuICAgIGNvbnN0IGZpdCA9IHBsYW5lRml0KHN1Yk9mZiwgc3ViWilcclxuICAgIGlmICghZml0KSB7XHJcbiAgICAgIGJhc2UucmVhc29uID0gJ05vIGVsZXZhdGlvbiBkYXRhIGF0IHRoaXMgcmFkaXVzJ1xyXG4gICAgICByZXR1cm4gYmFzZVxyXG4gICAgfVxyXG5cclxuICAgIGNvbnN0IHNsb3BlUmF0aW8gPSBNYXRoLmh5cG90KGZpdC5hLCBmaXQuYilcclxuICAgIGNvbnN0IGF6aW11dGggPSAoKE1hdGguYXRhbjIoLWZpdC5hLCAtZml0LmIpIC8gREVHKSArIDM2MCkgJSAzNjBcclxuICAgIGNvbnN0IHN1YlBpeGVsID0gcmVzb2x1dGlvbk0gIT0gbnVsbCAmJiAoMiAqIFIpIDwgby5taW5EZW1QaXhlbHNBY3Jvc3MgKiByZXNvbHV0aW9uTVxyXG4gICAgY29uc3Qgbm9pc2UgPSB2ZXJ0aWNhbE5vaXNlTShyZXNvbHV0aW9uTSlcclxuICAgIGNvbnN0IGJlbG93Tm9pc2VGbG9vciA9IGZpdC5yZWxpZWYgPCBvLm5vaXNlRmFjdG9yICogbm9pc2VcclxuICAgIGNvbnN0IHNsb3BlUGN0ID0gc2xvcGVSYXRpbyAqIDEwMFxyXG5cclxuICAgIGxldCByZWFzb246IHN0cmluZyB8IG51bGwgPSBudWxsXHJcbiAgICBsZXQgdXNhYmxlID0gdHJ1ZVxyXG4gICAgLy8gb3JkZXIgbWF0dGVyczogcmVwb3J0IHRoZSBtb3N0IGZ1bmRhbWVudGFsIGRpc3F1YWxpZmllciBmaXJzdFxyXG4gICAgaWYgKHN1YlBpeGVsKSB7XHJcbiAgICAgIHVzYWJsZSA9IGZhbHNlXHJcbiAgICAgIHJlYXNvbiA9ICdSaW5nIHNwYW5zIHVuZGVyICcgKyBvLm1pbkRlbVBpeGVsc0Fjcm9zcyArICcgREVNIGNlbGxzIGhlcmUgKCcgK1xyXG4gICAgICAgIChyZXNvbHV0aW9uTSA9PSBudWxsID8gJz8nIDogcmVzb2x1dGlvbk0udG9GaXhlZCgxKSkgK1xyXG4gICAgICAgICcgbSkg4oCUIG5vdCBhbiBpbmRlcGVuZGVudCBzZWNvbmQgb3BpbmlvbidcclxuICAgIH0gZWxzZSBpZiAoYmVsb3dOb2lzZUZsb29yKSB7XHJcbiAgICAgIHVzYWJsZSA9IGZhbHNlXHJcbiAgICAgIHJlYXNvbiA9ICdSZWxpZWYgYWNyb3NzIHRoaXMgcmluZyAoJyArIGZpdC5yZWxpZWYudG9GaXhlZCgyKSArXHJcbiAgICAgICAgJyBtKSBpcyB3aXRoaW4gREVNIG5vaXNlIOKAlCBkaXJlY3Rpb24gaXMgbm90IG1lYW5pbmdmdWwnXHJcbiAgICB9IGVsc2UgaWYgKHNsb3BlUGN0IDwgby5mbGF0UGN0KSB7XHJcbiAgICAgIHVzYWJsZSA9IGZhbHNlXHJcbiAgICAgIHJlYXNvbiA9ICdGbGF0IOKAlCBwYXRoIGluZGV0ZXJtaW5hdGUnXHJcbiAgICB9XHJcblxyXG4gICAgcmV0dXJuIHtcclxuICAgICAgcmFkaXVzTTogUixcclxuICAgICAgYXppbXV0aCxcclxuICAgICAgY2FyZGluYWw6IGNhcmRpbmFsKGF6aW11dGgpLFxyXG4gICAgICBzbG9wZVBjdCxcclxuICAgICAgc2xvcGVEZWc6IE1hdGguYXRhbihzbG9wZVJhdGlvKSAvIERFRyxcclxuICAgICAgcjI6IGZpdC5yMixcclxuICAgICAgblNhbXBsZXM6IGZpdC5uLFxyXG4gICAgICByZWxpZWZNOiBmaXQucmVsaWVmLFxyXG4gICAgICByZXNvbHV0aW9uTSxcclxuICAgICAgc3ViUGl4ZWwsXHJcbiAgICAgIGJlbG93Tm9pc2VGbG9vcixcclxuICAgICAgdXNhYmxlLFxyXG4gICAgICByZWFzb25cclxuICAgIH1cclxuICB9KVxyXG5cclxuICBjb25zdCBhZ3JlZW1lbnQgPSBhZ3JlZW1lbnRPZihyZXN1bHRzLCBvKVxyXG5cclxuICAvLyBsZWFkIHdpdGggdGhlIGZpbmVzdCB1c2FibGUgcmFkaXVzIOKAlCB0aGUgcmVzcG9uZGVyIGlzIHN0YW5kaW5nIHRoZXJlXHJcbiAgY29uc3QgdXNhYmxlTGlzdCA9IHJlc3VsdHMuZmlsdGVyKHIgPT4gci51c2FibGUpXHJcbiAgY29uc3QgcHJpbWFyeSA9IHVzYWJsZUxpc3QubGVuZ3RoID8gdXNhYmxlTGlzdFswXSA6IG51bGxcclxuICBjb25zdCBmaW5lc3RVc2FibGVNID0gdXNhYmxlTGlzdC5sZW5ndGhcclxuICAgID8gTWF0aC5taW4uYXBwbHkobnVsbCwgdXNhYmxlTGlzdC5tYXAociA9PiByLnJhZGl1c00pKVxyXG4gICAgOiBudWxsXHJcbiAgY29uc3QgZGl0Y2hTY2FsZVJlc29sdmVkID0gZmluZXN0VXNhYmxlTSAhPSBudWxsICYmIGZpbmVzdFVzYWJsZU0gPD0gby5kaXRjaFNjYWxlTVxyXG5cclxuICBpZiAocmVzdWx0cy5zb21lKHIgPT4gci5zdWJQaXhlbCkpIHtcclxuICAgIG5vdGVzLnB1c2goJ09uZSBvciBtb3JlIHJhZGlpIGFyZSBmaW5lciB0aGFuIHRoZSBERU0gaGVyZTsgdGhleSB3ZXJlIGV4Y2x1ZGVkIGZyb20gdGhlIGFncmVlbWVudCBjaGVjay4nKVxyXG4gIH1cclxuICBpZiAoIXByaW1hcnkpIHtcclxuICAgIG5vdGVzLnB1c2goJ05vIHJhZGl1cyBwcm9kdWNlZCBhIGRlZmVuc2libGUgZGlyZWN0aW9uIGF0IHRoaXMgcG9pbnQuJylcclxuICB9XHJcbiAgaWYgKHByaW1hcnkgJiYgIWRpdGNoU2NhbGVSZXNvbHZlZCkge1xyXG4gICAgY29uc3QgcmVzID0gcHJpbWFyeS5yZXNvbHV0aW9uTVxyXG4gICAgbm90ZXMucHVzaChcclxuICAgICAgJ0RpdGNoIHNjYWxlIG5vdCByZXNvbHZlZCBoZXJlOiB0aGUgZmluZXN0IHVzYWJsZSByYWRpdXMgaXMgJyArIGZpbmVzdFVzYWJsZU0gK1xyXG4gICAgICAnIG0nICsgKHJlcyAhPSBudWxsID8gJyAoREVNIGlzICcgKyByZXMudG9GaXhlZCgxKSArICcgbSknIDogJycpICtcclxuICAgICAgJy4gQSBkaXRjaCwgc2hvdWxkZXIgb3IgY3Jvd24gY291bGQgc3RpbGwgY29udHJvbCB0aGUgZmlyc3QgZmV3IG1ldHJlcywgJyArXHJcbiAgICAgICdhbmQgbm90aGluZyBzYW1wbGVkIGhlcmUgd291bGQgc2VlIGl0LicpXHJcbiAgfVxyXG4gIGlmIChhZ3JlZW1lbnQubGV2ZWwgPT09ICdESVZFUkdFTlQnKSB7XHJcbiAgICBub3Rlcy5wdXNoKCdNaWNyby10b3BvZ3JhcGh5IGRvbWluYXRlcyDigJQgbGlrZWx5IGEgZGl0Y2gsIHJ1dCwgYmVybSBvciBiYWxsYXN0IHNob3VsZGVyLiBUaGVyZSBpcyBubyBzaW5nbGUgYW5zd2VyIGhlcmUuJylcclxuICB9XHJcbiAgY29uc3QgbG93UjIgPSB1c2FibGVMaXN0LmZpbHRlcihyID0+IHIucjIgIT0gbnVsbCAmJiAoci5yMiBhcyBudW1iZXIpIDwgMC41KVxyXG4gIGlmIChsb3dSMi5sZW5ndGgpIHtcclxuICAgIG5vdGVzLnB1c2goJ1Bvb3IgcGxhbmUgZml0IGF0ICcgKyBsb3dSMi5tYXAociA9PiByLnJhZGl1c00gKyAnIG0nKS5qb2luKCcsICcpICtcclxuICAgICAgJyDigJQgdGhlIGdyb3VuZCBoZXJlIGlzIG5vdCBwbGFuYXIuJylcclxuICB9XHJcblxyXG4gIHJldHVybiB7XHJcbiAgICBsYXQsXHJcbiAgICBsb24sXHJcbiAgICBjZW50ZXJFbGV2TSxcclxuICAgIHJhZGlpOiByZXN1bHRzLFxyXG4gICAgYWdyZWVtZW50LFxyXG4gICAgcHJpbWFyeSxcclxuICAgIGRpdGNoU2NhbGVSZXNvbHZlZCxcclxuICAgIGZpbmVzdFVzYWJsZU0sXHJcbiAgICBub3Rlc1xyXG4gIH1cclxufVxyXG4iLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfZXNyaV9HcmFwaGljX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2VzcmlfY29yZV9yZWFjdGl2ZVV0aWxzX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2VzcmlfZ2VvbWV0cnlfUG9pbnRfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfZXNyaV9nZW9tZXRyeV9Qb2x5bGluZV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9lc3JpX2xheWVyc19HcmFwaGljc0xheWVyX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfY29yZV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV9fZW1vdGlvbl9yZWFjdF9qc3hfcnVudGltZV9fOyIsIm1vZHVsZS5leHBvcnRzID0gX19XRUJQQUNLX0VYVEVSTkFMX01PRFVMRV93aWRnZXRzX3NoYXJlZF9jb2RlX21hcF92aWV3X187IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDaGVjayBpZiBtb2R1bGUgZXhpc3RzIChkZXZlbG9wbWVudCBvbmx5KVxuXHRpZiAoX193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0gPT09IHVuZGVmaW5lZCkge1xuXHRcdHZhciBlID0gbmV3IEVycm9yKFwiQ2Fubm90IGZpbmQgbW9kdWxlICdcIiArIG1vZHVsZUlkICsgXCInXCIpO1xuXHRcdGUuY29kZSA9ICdNT0RVTEVfTk9UX0ZPVU5EJztcblx0XHR0aHJvdyBlO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiLy8gZGVmaW5lIGdldHRlciBmdW5jdGlvbnMgZm9yIGhhcm1vbnkgZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5kID0gKGV4cG9ydHMsIGRlZmluaXRpb24pID0+IHtcblx0Zm9yKHZhciBrZXkgaW4gZGVmaW5pdGlvbikge1xuXHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhkZWZpbml0aW9uLCBrZXkpICYmICFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywga2V5KSkge1xuXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIGtleSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGRlZmluaXRpb25ba2V5XSB9KTtcblx0XHR9XG5cdH1cbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5vID0gKG9iaiwgcHJvcCkgPT4gKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmosIHByb3ApKSIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7IiwiLyoqXHJcbiAqIFdlYnBhY2sgd2lsbCByZXBsYWNlIF9fd2VicGFja19wdWJsaWNfcGF0aF9fIHdpdGggX193ZWJwYWNrX3JlcXVpcmVfXy5wIHRvIHNldCB0aGUgcHVibGljIHBhdGggZHluYW1pY2FsbHkuXHJcbiAqIFRoZSByZWFzb24gd2h5IHdlIGNhbid0IHNldCB0aGUgcHVibGljUGF0aCBpbiB3ZWJwYWNrIGNvbmZpZyBpczogd2UgY2hhbmdlIHRoZSBwdWJsaWNQYXRoIHdoZW4gZG93bmxvYWQuXHJcbiAqICovXHJcbl9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gd2luZG93LmppbXVDb25maWcuYmFzZVVybFxyXG4iLCIvKipcclxuICogRG93bmdyYWRpZW50IERpcmVjdGlvbiB3aWRnZXQg4oCUIHJ1bnRpbWUuXHJcbiAqXHJcbiAqIENsaWNrIGEgcmVsZWFzZSBwb2ludCBvbiB0aGUgZ3JvdW5kOiB0aGUgd2lkZ2V0IHNhbXBsZXMgdGhlIFVTR1MgM0RFUCBERU0gb25cclxuICogY29uY2VudHJpYyByaW5ncywgZml0cyBhIHBsYW5lIGF0IGVhY2ggcmFkaXVzLCBhbmQgZHJhd3MgdGhlIHN0ZWVwZXN0LWRlc2NlbnRcclxuICogZGlyZWN0aW9uLiBUaGUgdGhyZWUgcmFkaWkgYXJlIGNvbXBhcmVkIGFnYWluc3QgZWFjaCBvdGhlciDigJQgd2hlcmUgdGhleVxyXG4gKiBkaXNhZ3JlZSwgdGhlIHRlcnJhaW4gaXMgdGVsbGluZyB5b3UgdGhhdCBtaWNyby10b3BvZ3JhcGh5IChhIGRpdGNoLCBhIGJlcm0sXHJcbiAqIGEgYmFsbGFzdCBzaG91bGRlcikgY29udHJvbHMgdGhlIHJ1bm9mZiBhbmQgdGhlcmUgaXMgbm8gc2luZ2xlIGFuc3dlci5cclxuICpcclxuICogRXBoZW1lcmFsOiBub3RoaW5nIGlzIHdyaXR0ZW4gdG8gYW55IGxheWVyLiBDbGVhciAob3IgdW5tb3VudCkgcmVtb3ZlcyBpdCBhbGwuXHJcbiAqL1xyXG5pbXBvcnQgeyBSZWFjdCwgdHlwZSBBbGxXaWRnZXRQcm9wcyB9IGZyb20gJ2ppbXUtY29yZSdcclxuaW1wb3J0IHsgdXNlTWFwVmlldyB9IGZyb20gJ3dpZGdldHMvc2hhcmVkLWNvZGUvbWFwLXZpZXcnXHJcbmltcG9ydCBHcmFwaGljc0xheWVyIGZyb20gJ2VzcmkvbGF5ZXJzL0dyYXBoaWNzTGF5ZXInXHJcbmltcG9ydCBHcmFwaGljIGZyb20gJ2VzcmkvR3JhcGhpYydcclxuaW1wb3J0IFBvaW50IGZyb20gJ2VzcmkvZ2VvbWV0cnkvUG9pbnQnXHJcbmltcG9ydCBQb2x5bGluZSBmcm9tICdlc3JpL2dlb21ldHJ5L1BvbHlsaW5lJ1xyXG4vLyBBY2Nlc3Nvci53YXRjaCgpIHdhcyBSRU1PVkVEIGluIEBhcmNnaXMvY29yZSA1LjAsIHdoaWNoIEV4QiAxLjIwIGJ1bmRsZXMuXHJcbi8vIHJlYWN0aXZlVXRpbHMgaXMgdGhlIHN1cHBvcnRlZCByZXBsYWNlbWVudCAoc2FtZSBwYXR0ZXJuIGFzIGdvb2dsZS1kaXJlY3Rpb25zKS5cclxuaW1wb3J0IHsgd2F0Y2ggfSBmcm9tICdlc3JpL2NvcmUvcmVhY3RpdmVVdGlscydcclxuaW1wb3J0IHR5cGUgeyBJTUNvbmZpZyB9IGZyb20gJy4uL2NvbmZpZydcclxuaW1wb3J0IHsgcmluZ1BsYW4sIGFuYWx5emUsIG1QZXJEZWcsIHR5cGUgR3JhZGllbnRSZXN1bHQsIHR5cGUgUmFkaXVzUmVzdWx0IH0gZnJvbSAnLi4vZ3JhZGllbnQnXHJcbmltcG9ydCB7IHNhbXBsZUVsZXZhdGlvbnMsIHNvdXJjZUxhYmVsIH0gZnJvbSAnLi4vZWxldmF0aW9uJ1xyXG5cclxuY29uc3QgeyB1c2VTdGF0ZSwgdXNlUmVmLCB1c2VFZmZlY3QsIHVzZUNhbGxiYWNrIH0gPSBSZWFjdFxyXG5cclxuLy8gV1JJIDIwMjUgYnJhbmQg4oCUIFJhcGlkcyBHcmF5IHBhbmVscywgTWF5ZGF5IENyaW1zb24gYWNjZW50LiBObyBibHVlLlxyXG5jb25zdCBSQVBJRFNfR1JBWSA9ICcjM0EzQzNDJ1xyXG5jb25zdCBDUklNU09OID0gJyNFQzIzMjknXHJcblxyXG5jb25zdCBCQURHRTogUmVjb3JkPHN0cmluZywgeyBjb2xvcjogc3RyaW5nLCBsYWJlbDogc3RyaW5nLCBibHVyYjogc3RyaW5nIH0+ID0ge1xyXG4gIENPTlNJU1RFTlQ6IHtcclxuICAgIGNvbG9yOiAnIzJFN0QzMicsXHJcbiAgICBsYWJlbDogJ0NPTlNJU1RFTlQnLFxyXG4gICAgYmx1cmI6ICdBbGwgcmFkaWkgYWdyZWUuIFRoZSBhcnJvdyBpcyB0cnVzdHdvcnRoeSBhdCB0aGlzIHNjYWxlLidcclxuICB9LFxyXG4gICdTQ0FMRS1ERVBFTkRFTlQnOiB7XHJcbiAgICBjb2xvcjogJyNCODc5MUInLFxyXG4gICAgbGFiZWw6ICdTQ0FMRS1ERVBFTkRFTlQnLFxyXG4gICAgYmx1cmI6ICdEaXJlY3Rpb24gY2hhbmdlcyB3aXRoIHRoZSByYWRpdXMuIFJlYWQgYWxsIGFycm93cyBiZWZvcmUgc2l0aW5nIGNvbnRhaW5tZW50LidcclxuICB9LFxyXG4gIERJVkVSR0VOVDoge1xyXG4gICAgY29sb3I6IENSSU1TT04sXHJcbiAgICBsYWJlbDogJ0RJVkVSR0VOVCcsXHJcbiAgICBibHVyYjogJ1JhZGlpIGRpc2FncmVlIHNoYXJwbHkg4oCUIG1pY3JvLXRvcG9ncmFwaHkgY29udHJvbHMgdGhpcyBwb2ludC4gVGhlcmUgaXMgbm8gc2luZ2xlIGFuc3dlci4nXHJcbiAgfSxcclxuICBTSU5HTEU6IHtcclxuICAgIGNvbG9yOiAnI0I4NzkxQicsXHJcbiAgICBsYWJlbDogJ1NJTkdMRSBTQ0FMRSBPTkxZJyxcclxuICAgIGJsdXJiOiAnT25seSBvbmUgcmFkaXVzIHdhcyB1c2FibGUgaGVyZSwgc28gbm8gY3Jvc3Mtc2NhbGUgY2hlY2sgd2FzIHBvc3NpYmxlLidcclxuICB9LFxyXG4gIE5PTkU6IHtcclxuICAgIGNvbG9yOiAnIzZCNkU2RScsXHJcbiAgICBsYWJlbDogJ0lOREVURVJNSU5BVEUnLFxyXG4gICAgYmx1cmI6ICdObyByYWRpdXMgcHJvZHVjZWQgYSBkZWZlbnNpYmxlIGRpcmVjdGlvbi4nXHJcbiAgfVxyXG59XHJcblxyXG5jb25zdCBNX1RPX0ZUID0gMy4yODA4Mzk4OTVcclxuXHJcbi8qKlxyXG4gKiBQaWNrIHRoZSBiYWRnZSBmb3IgYSByZXN1bHQuIFdoZW4gbm8gcmFkaXVzIGZpbmUgZW5vdWdoIHRvIHNlZSBhIGRpdGNoXHJcbiAqIHN1cnZpdmVkIHRoZSB0cnVzdCBnYXRlcywgXCJ0aGUgcmFkaWkgYWdyZWVcIiBvbmx5IG1lYW5zIFwid2UgbmV2ZXIgbG9va2VkIHdoZXJlXHJcbiAqIHRoZSBkaXRjaCBpc1wiIOKAlCBzbyB0aGUgZ3JlZW4gQ09OU0lTVEVOVCBiYWRnZSBpcyBkb3duZ3JhZGVkIHRvIGFtYmVyIGFuZCBzYXlzXHJcbiAqIHNvLiBXYXJuaW5nIHN0YXRlcyBhcmUgYWxyZWFkeSB3YXJuaW5ncyBhbmQgcGFzcyB0aHJvdWdoIHVuY2hhbmdlZC5cclxuICovXHJcbmZ1bmN0aW9uIGJhZGdlRm9yIChyZXM6IEdyYWRpZW50UmVzdWx0KSB7XHJcbiAgY29uc3QgYmFzZSA9IEJBREdFW3Jlcy5hZ3JlZW1lbnQubGV2ZWxdIHx8IEJBREdFLk5PTkVcclxuICBpZiAocmVzLmRpdGNoU2NhbGVSZXNvbHZlZCkgcmV0dXJuIGJhc2VcclxuICBpZiAocmVzLmFncmVlbWVudC5sZXZlbCA9PT0gJ0NPTlNJU1RFTlQnKSB7XHJcbiAgICByZXR1cm4ge1xyXG4gICAgICBjb2xvcjogJyNCODc5MUInLFxyXG4gICAgICBsYWJlbDogJ0NPTlNJU1RFTlQg4oCUIExBTkRGT1JNIE9OTFknLFxyXG4gICAgICBibHVyYjogJ1RoZSByYWRpaSB0aGF0IHJhbiBhZ3JlZSwgYnV0IG5vbmUgd2FzIGZpbmUgZW5vdWdoIHRvIHNlZSBhIGRpdGNoLCAnICtcclxuICAgICAgICAnc2hvdWxkZXIgb3IgY3Jvd24gaGVyZS4gVGhvc2UgY29udHJvbCB0aGUgZmlyc3QgZmV3IG1ldHJlcyBhbmQgd2VyZSBub3Qgc2FtcGxlZC4nXHJcbiAgICB9XHJcbiAgfVxyXG4gIGlmIChyZXMuYWdyZWVtZW50LmxldmVsID09PSAnU0lOR0xFJykge1xyXG4gICAgcmV0dXJuIHtcclxuICAgICAgY29sb3I6ICcjQjg3OTFCJyxcclxuICAgICAgbGFiZWw6ICdMQU5ERk9STSBTQ0FMRSBPTkxZJyxcclxuICAgICAgYmx1cmI6ICdPbmUgdXNhYmxlIHJhZGl1cywgYW5kIGl0IGlzIHRvbyBjb2Fyc2UgdG8gc2VlIGEgZGl0Y2ggb3Igc2hvdWxkZXIuICcgK1xyXG4gICAgICAgICdUcmVhdCB0aGlzIGFzIHRoZSBsYW5kZm9ybSB0cmVuZCwgbm90IHRoZSBwYXRoIG9mZiB0aGUgcHJpc20uJ1xyXG4gICAgfVxyXG4gIH1cclxuICByZXR1cm4gYmFzZVxyXG59XHJcblxyXG5jb25zdCBXaWRnZXQgPSAocHJvcHM6IEFsbFdpZGdldFByb3BzPElNQ29uZmlnPikgPT4ge1xyXG4gIGNvbnN0IGMgPSBwcm9wcy5jb25maWdcclxuICAvLyBzaGFyZWQgbWFwIGJpbmRpbmcg4oCUIHdhcm5zIHdoZW4gdXNlTWFwV2lkZ2V0SWRzIG5hbWVzIGEgbWFwIHRoYXQgaXMgbm90IG9uIHRoaXMgcGFnZVxyXG4gIGNvbnN0IHsgam12LCBiaW5kaW5nOiBtYXBCaW5kaW5nLCB3YXJuaW5nOiBtYXBXYXJuaW5nIH0gPSB1c2VNYXBWaWV3KHByb3BzKVxyXG4gIGNvbnN0IFthcm1pbmcsIHNldEFybWluZ10gPSB1c2VTdGF0ZShmYWxzZSlcclxuICBjb25zdCBbYnVzeSwgc2V0QnVzeV0gPSB1c2VTdGF0ZShmYWxzZSlcclxuICBjb25zdCBbc3RhdHVzLCBzZXRTdGF0dXNdID0gdXNlU3RhdGUoJ0NsaWNrIFwiU2V0IHJlbGVhc2UgcG9pbnRcIiwgdGhlbiBjbGljayB0aGUgbWFwLicpXHJcbiAgY29uc3QgW3Jlc3VsdCwgc2V0UmVzdWx0XSA9IHVzZVN0YXRlPEdyYWRpZW50UmVzdWx0PihudWxsKVxyXG4gIGNvbnN0IFtlcnIsIHNldEVycl0gPSB1c2VTdGF0ZTxzdHJpbmc+KG51bGwpXHJcbiAgY29uc3QgW3VuaXRzLCBzZXRVbml0c10gPSB1c2VTdGF0ZTwnbWV0cmljJyB8ICdpbXBlcmlhbCc+KGMudW5pdHMgfHwgJ2ltcGVyaWFsJylcclxuXHJcbiAgY29uc3QgcmVzdWx0UmVmID0gdXNlUmVmPEdyYWRpZW50UmVzdWx0PihudWxsKVxyXG4gIGNvbnN0IGxheWVyUmVmID0gdXNlUmVmPF9fZXNyaS5HcmFwaGljc0xheWVyPihudWxsKVxyXG4gIGNvbnN0IGNsaWNrUmVmID0gdXNlUmVmPF9fZXNyaS5IYW5kbGU+KG51bGwpXHJcbiAgY29uc3QgYWJvcnRSZWYgPSB1c2VSZWY8QWJvcnRDb250cm9sbGVyPihudWxsKVxyXG4gIGNvbnN0IGFybWluZ1JlZiA9IHVzZVJlZihmYWxzZSlcclxuICBhcm1pbmdSZWYuY3VycmVudCA9IGFybWluZ1xyXG5cclxuICBjb25zdCByYWRpaSA9IChjLnJhZGlpTT8uYXNNdXRhYmxlID8gYy5yYWRpaU0uYXNNdXRhYmxlKCkgOiBjLnJhZGlpTSkgYXMgbnVtYmVyW10gfHwgWzUsIDE1LCA1MF1cclxuICBjb25zdCBvcHRzID0ge1xyXG4gICAgZmxhdFBjdDogYy5mbGF0UGN0ID8/IDEuMCxcclxuICAgIG5vaXNlRmFjdG9yOiBjLm5vaXNlRmFjdG9yID8/IDMsXHJcbiAgICBtaW5EZW1QaXhlbHNBY3Jvc3M6IGMubWluRGVtUGl4ZWxzQWNyb3NzID8/IDIsXHJcbiAgICBkaXRjaFNjYWxlTTogYy5kaXRjaFNjYWxlTSA/PyAxMCxcclxuICAgIGNvbnNpc3RlbnREZWc6IGMuY29uc2lzdGVudERlZyA/PyAxNSxcclxuICAgIHNjYWxlRGVwZW5kZW50RGVnOiBjLnNjYWxlRGVwZW5kZW50RGVnID8/IDQ1XHJcbiAgfVxyXG5cclxuICBjb25zdCBlbnN1cmVMYXllciA9IHVzZUNhbGxiYWNrKCh2aWV3OiBfX2VzcmkuTWFwVmlldykgPT4ge1xyXG4gICAgaWYgKCFsYXllclJlZi5jdXJyZW50KSB7XHJcbiAgICAgIGxheWVyUmVmLmN1cnJlbnQgPSBuZXcgR3JhcGhpY3NMYXllcih7IGxpc3RNb2RlOiAnaGlkZScsIHRpdGxlOiAnRG93bmdyYWRpZW50JyB9KVxyXG4gICAgICB2aWV3Lm1hcC5hZGQobGF5ZXJSZWYuY3VycmVudClcclxuICAgIH1cclxuICAgIHJldHVybiBsYXllclJlZi5jdXJyZW50XHJcbiAgfSwgW10pXHJcblxyXG4gIGNvbnN0IGNsZWFyR3JhcGhpY3MgPSB1c2VDYWxsYmFjaygoKSA9PiB7XHJcbiAgICBsYXllclJlZi5jdXJyZW50Py5yZW1vdmVBbGwoKVxyXG4gIH0sIFtdKVxyXG5cclxuICAvKiogRHJhdyB0aGUgY2xpY2sgbWFya2VyIHBsdXMgb25lIGFycm93IHBlciB1c2FibGUgcmFkaXVzLiAqL1xyXG4gIGNvbnN0IGRyYXcgPSB1c2VDYWxsYmFjaygodmlldzogX19lc3JpLk1hcFZpZXcsIHJlczogR3JhZGllbnRSZXN1bHQpID0+IHtcclxuICAgIGNvbnN0IGxheWVyID0gZW5zdXJlTGF5ZXIodmlldylcclxuICAgIGxheWVyLnJlbW92ZUFsbCgpXHJcblxyXG4gICAgbGF5ZXIuYWRkKG5ldyBHcmFwaGljKHtcclxuICAgICAgZ2VvbWV0cnk6IG5ldyBQb2ludCh7IGxvbmdpdHVkZTogcmVzLmxvbiwgbGF0aXR1ZGU6IHJlcy5sYXQgfSksXHJcbiAgICAgIHN5bWJvbDoge1xyXG4gICAgICAgIHR5cGU6ICdzaW1wbGUtbWFya2VyJyxcclxuICAgICAgICBzdHlsZTogJ2NpcmNsZScsXHJcbiAgICAgICAgc2l6ZTogOSxcclxuICAgICAgICBjb2xvcjogWzIzNiwgMzUsIDQxLCAwLjldLFxyXG4gICAgICAgIG91dGxpbmU6IHsgY29sb3I6IFsyNTUsIDI1NSwgMjU1LCAwLjk1XSwgd2lkdGg6IDEuNSB9XHJcbiAgICAgIH0gYXMgYW55XHJcbiAgICB9KSlcclxuXHJcbiAgICBjb25zdCBhbGxVc2FibGUgPSByZXMucmFkaWkuZmlsdGVyKHIgPT4gci51c2FibGUgJiYgci5hemltdXRoICE9IG51bGwpXHJcbiAgICBpZiAoIWFsbFVzYWJsZS5sZW5ndGgpIHJldHVyblxyXG4gICAgLy8gQ09OU0lTVEVOVCBtZWFucyB0aGUgcmFkaWkgYWdyZWUsIHNvIG9uZSBhcnJvdyBJUyB0aGUgYW5zd2VyIOKAlCBzdGFja2luZ1xyXG4gICAgLy8gdGhyZWUgaWRlbnRpY2FsIGFycm93aGVhZHMganVzdCBjbHV0dGVycyBpdC4gRGlzYWdyZWVtZW50IHNob3dzIGFsbCBvZiB0aGVtLlxyXG4gICAgY29uc3QgdXNhYmxlID0gcmVzLmFncmVlbWVudC5sZXZlbCA9PT0gJ0NPTlNJU1RFTlQnICYmIHJlcy5wcmltYXJ5XHJcbiAgICAgID8gW3Jlcy5wcmltYXJ5XVxyXG4gICAgICA6IGFsbFVzYWJsZVxyXG5cclxuICAgIGNvbnN0IGJhZGdlID0gYmFkZ2VGb3IocmVzKVxyXG4gICAgY29uc3QgcmdiID0gaGV4VG9SZ2IoYmFkZ2UuY29sb3IpXHJcbiAgICBjb25zdCBtYXhSID0gTWF0aC5tYXgoLi4udXNhYmxlLm1hcChyID0+IHIucmFkaXVzTSkpXHJcbiAgICAvLyBTaXplIHRoZSBhcnJvdyBpbiBTQ1JFRU4gUElYRUxTLCBub3QgZml4ZWQgZ3JvdW5kIG1ldHJlczogYSA2MCBtIGFycm93IGlzXHJcbiAgICAvLyBhbiBpbnZpc2libGUgc211ZGdlIGF0IHoxMyBhbmQgYSBzcGlrZSBvZmYgdGhlIHNjcmVlbiBhdCB6MTkuIHZpZXcucmVzb2x1dGlvblxyXG4gICAgLy8gaXMgaW4gV2ViIE1lcmNhdG9yIHVuaXRzLCB3aGljaCBvdmVyc3RhdGUgZ3JvdW5kIGRpc3RhbmNlIGJ5IDEvY29zKGxhdCkuXHJcbiAgICBjb25zdCBtUGVyUHggPSAodmlldy5yZXNvbHV0aW9uIHx8IDEpICogTWF0aC5jb3MocmVzLmxhdCAqIE1hdGguUEkgLyAxODApXHJcbiAgICBjb25zdCBiYXNlTGVuID0gKGMuYXJyb3dMZW5ndGhQeCA/PyA3OCkgKiBtUGVyUHhcclxuICAgIGNvbnN0IHsgbUxhdCwgbUxvbiB9ID0gbVBlckRlZyhyZXMubGF0KVxyXG4gICAgY29uc3Qgc2hvd0xhYmVscyA9IHVzYWJsZS5sZW5ndGggPiAxICYmIHJlcy5hZ3JlZW1lbnQubGV2ZWwgIT09ICdDT05TSVNURU5UJ1xyXG5cclxuICAgIC8vIGZpbmVzdCByYWRpdXMgZHJhd24gbGFzdCBzbyBpdCBzaXRzIG9uIHRvcFxyXG4gICAgY29uc3Qgb3JkZXJlZCA9IHVzYWJsZS5zbGljZSgpLnNvcnQoKGEsIGIpID0+IGIucmFkaXVzTSAtIGEucmFkaXVzTSlcclxuICAgIGZvciAoY29uc3QgciBvZiBvcmRlcmVkKSB7XHJcbiAgICAgIC8vIGFycm93IGxlbmd0aCBlbmNvZGVzIHRoZSByYWRpdXMgaXQgY2FtZSBmcm9tIChmbG9vciBrZWVwcyB0aGUgZmluZXN0IHZpc2libGUpXHJcbiAgICAgIGNvbnN0IGZyYWMgPSBNYXRoLm1heCgwLjQsIHIucmFkaXVzTSAvIG1heFIpXHJcbiAgICAgIGNvbnN0IGxlbiA9IGJhc2VMZW4gKiBmcmFjXHJcbiAgICAgIGNvbnN0IGF6ID0gKHIuYXppbXV0aCBhcyBudW1iZXIpICogTWF0aC5QSSAvIDE4MFxyXG4gICAgICBjb25zdCBkRSA9IGxlbiAqIE1hdGguc2luKGF6KVxyXG4gICAgICBjb25zdCBkTiA9IGxlbiAqIE1hdGguY29zKGF6KVxyXG4gICAgICBjb25zdCBsb24xID0gcmVzLmxvbiArIGRFIC8gbUxvblxyXG4gICAgICBjb25zdCBsYXQxID0gcmVzLmxhdCArIGROIC8gbUxhdFxyXG4gICAgICBjb25zdCB3aWR0aCA9IHIucmFkaXVzTSA9PT0gbWF4UiA/IDIgOiB1c2FibGUubGVuZ3RoID4gMiAmJiByID09PSBvcmRlcmVkWzFdID8gMyA6IDRcclxuXHJcbiAgICAgIGxheWVyLmFkZChuZXcgR3JhcGhpYyh7XHJcbiAgICAgICAgZ2VvbWV0cnk6IG5ldyBQb2x5bGluZSh7XHJcbiAgICAgICAgICBwYXRoczogW1tbcmVzLmxvbiwgcmVzLmxhdF0sIFtsb24xLCBsYXQxXV1dLFxyXG4gICAgICAgICAgc3BhdGlhbFJlZmVyZW5jZTogeyB3a2lkOiA0MzI2IH1cclxuICAgICAgICB9KSxcclxuICAgICAgICBzeW1ib2w6IHtcclxuICAgICAgICAgIHR5cGU6ICdzaW1wbGUtbGluZScsXHJcbiAgICAgICAgICBjb2xvcjogW3JnYlswXSwgcmdiWzFdLCByZ2JbMl0sIDAuOTVdLFxyXG4gICAgICAgICAgd2lkdGgsXHJcbiAgICAgICAgICBjYXA6ICdidXR0J1xyXG4gICAgICAgIH0gYXMgYW55XHJcbiAgICAgIH0pKVxyXG5cclxuICAgICAgbGF5ZXIuYWRkKG5ldyBHcmFwaGljKHtcclxuICAgICAgICBnZW9tZXRyeTogbmV3IFBvaW50KHsgbG9uZ2l0dWRlOiBsb24xLCBsYXRpdHVkZTogbGF0MSB9KSxcclxuICAgICAgICBzeW1ib2w6IHtcclxuICAgICAgICAgIHR5cGU6ICdzaW1wbGUtbWFya2VyJyxcclxuICAgICAgICAgIHN0eWxlOiAndHJpYW5nbGUnLFxyXG4gICAgICAgICAgc2l6ZTogMTEgKyB3aWR0aCxcclxuICAgICAgICAgIGFuZ2xlOiByLmF6aW11dGggYXMgbnVtYmVyLCAvLyBjbG9ja3dpc2UgZnJvbSBub3J0aCwgbWF0Y2hlcyBvdXIgYXppbXV0aFxyXG4gICAgICAgICAgY29sb3I6IFtyZ2JbMF0sIHJnYlsxXSwgcmdiWzJdLCAwLjk1XSxcclxuICAgICAgICAgIG91dGxpbmU6IHsgY29sb3I6IFsyNTUsIDI1NSwgMjU1LCAwLjldLCB3aWR0aDogMSB9XHJcbiAgICAgICAgfSBhcyBhbnlcclxuICAgICAgfSkpXHJcblxyXG4gICAgICBpZiAoc2hvd0xhYmVscykge1xyXG4gICAgICAgIGxheWVyLmFkZChuZXcgR3JhcGhpYyh7XHJcbiAgICAgICAgICBnZW9tZXRyeTogbmV3IFBvaW50KHsgbG9uZ2l0dWRlOiBsb24xLCBsYXRpdHVkZTogbGF0MSB9KSxcclxuICAgICAgICAgIHN5bWJvbDoge1xyXG4gICAgICAgICAgICB0eXBlOiAndGV4dCcsXHJcbiAgICAgICAgICAgIHRleHQ6IHIucmFkaXVzTSArICcgbScsXHJcbiAgICAgICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXHJcbiAgICAgICAgICAgIGhhbG9Db2xvcjogUkFQSURTX0dSQVksXHJcbiAgICAgICAgICAgIGhhbG9TaXplOiAyLFxyXG4gICAgICAgICAgICBmb250OiB7IHNpemU6IDEwLCB3ZWlnaHQ6ICdib2xkJyB9LFxyXG4gICAgICAgICAgICB5b2Zmc2V0OiAtMTZcclxuICAgICAgICAgIH0gYXMgYW55XHJcbiAgICAgICAgfSkpXHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9LCBbYy5hcnJvd0xlbmd0aFB4LCBlbnN1cmVMYXllcl0pXHJcblxyXG4gIGNvbnN0IHJ1bkF0ID0gdXNlQ2FsbGJhY2soYXN5bmMgKHZpZXc6IF9fZXNyaS5NYXBWaWV3LCBsYXQ6IG51bWJlciwgbG9uOiBudW1iZXIpID0+IHtcclxuICAgIC8vIGFib3J0IGFueSBpbi1mbGlnaHQgc2FtcGxpbmcg4oCUIHJhcGlkIGNsaWNraW5nIG11c3Qgbm90IHJhY2VcclxuICAgIGFib3J0UmVmLmN1cnJlbnQ/LmFib3J0KClcclxuICAgIGNvbnN0IGFjID0gbmV3IEFib3J0Q29udHJvbGxlcigpXHJcbiAgICBhYm9ydFJlZi5jdXJyZW50ID0gYWNcclxuXHJcbiAgICBzZXRCdXN5KHRydWUpXHJcbiAgICBzZXRFcnIobnVsbClcclxuICAgIHNldFN0YXR1cygnU2FtcGxpbmcgZWxldmF0aW9u4oCmJylcclxuICAgIHRyeSB7XHJcbiAgICAgIGNvbnN0IHBsYW4gPSByaW5nUGxhbihsYXQsIGxvbiwgcmFkaWksIGMuc2FtcGxlc1BlclJpbmcgPz8gMTYpXHJcbiAgICAgIGNvbnN0IHsgdmFsdWVzLCByZXNvbHV0aW9ucywgYW5zd2VyZWQgfSA9IGF3YWl0IHNhbXBsZUVsZXZhdGlvbnMocGxhbi5wb2ludHMsIHtcclxuICAgICAgICBzZXJ2aWNlVXJsOiBjLmVsZXZhdGlvblNlcnZpY2VVcmwsXHJcbiAgICAgICAgc2lnbmFsOiBhYy5zaWduYWxcclxuICAgICAgfSlcclxuICAgICAgaWYgKGFjLnNpZ25hbC5hYm9ydGVkKSByZXR1cm5cclxuICAgICAgaWYgKCFhbnN3ZXJlZCkge1xyXG4gICAgICAgIGNsZWFyR3JhcGhpY3MoKVxyXG4gICAgICAgIHJlc3VsdFJlZi5jdXJyZW50ID0gbnVsbFxyXG4gICAgICAgIHNldFJlc3VsdChudWxsKVxyXG4gICAgICAgIHNldFN0YXR1cygnJylcclxuICAgICAgICBzZXRFcnIoJ05vIGVsZXZhdGlvbiBkYXRhIGF0IHRoaXMgcG9pbnQg4oCUIG91dHNpZGUgREVNIGNvdmVyYWdlICgzREVQIGNvdmVycyBOb3J0aCBBbWVyaWNhKS4nKVxyXG4gICAgICAgIHJldHVyblxyXG4gICAgICB9XHJcbiAgICAgIGNvbnN0IHJlcyA9IGFuYWx5emUobGF0LCBsb24sIHBsYW4sIHZhbHVlcywgcmVzb2x1dGlvbnMsIG9wdHMpXHJcbiAgICAgIHJlc3VsdFJlZi5jdXJyZW50ID0gcmVzXHJcbiAgICAgIHNldFJlc3VsdChyZXMpXHJcbiAgICAgIGRyYXcodmlldywgcmVzKVxyXG4gICAgICBzZXRTdGF0dXMoJycpXHJcbiAgICB9IGNhdGNoIChlOiBhbnkpIHtcclxuICAgICAgaWYgKGU/Lm5hbWUgPT09ICdBYm9ydEVycm9yJykgcmV0dXJuXHJcbiAgICAgIGNsZWFyR3JhcGhpY3MoKVxyXG4gICAgICByZXN1bHRSZWYuY3VycmVudCA9IG51bGxcclxuICAgICAgc2V0UmVzdWx0KG51bGwpXHJcbiAgICAgIHNldFN0YXR1cygnJylcclxuICAgICAgc2V0RXJyKGU/Lm1lc3NhZ2UgfHwgU3RyaW5nKGUpKVxyXG4gICAgfSBmaW5hbGx5IHtcclxuICAgICAgaWYgKGFib3J0UmVmLmN1cnJlbnQgPT09IGFjKSB7XHJcbiAgICAgICAgYWJvcnRSZWYuY3VycmVudCA9IG51bGxcclxuICAgICAgICBzZXRCdXN5KGZhbHNlKVxyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgcmVhY3QtaG9va3MvZXhoYXVzdGl2ZS1kZXBzXHJcbiAgfSwgW3JhZGlpLmpvaW4oJywnKSwgYy5zYW1wbGVzUGVyUmluZywgYy5lbGV2YXRpb25TZXJ2aWNlVXJsLCBkcmF3LCBjbGVhckdyYXBoaWNzLFxyXG4gICAgb3B0cy5mbGF0UGN0LCBvcHRzLm5vaXNlRmFjdG9yLCBvcHRzLm1pbkRlbVBpeGVsc0Fjcm9zcywgb3B0cy5kaXRjaFNjYWxlTSxcclxuICAgIG9wdHMuY29uc2lzdGVudERlZywgb3B0cy5zY2FsZURlcGVuZGVudERlZ10pXHJcblxyXG4gIC8vIG1hcCBjbGljayB3aXJpbmcg4oCUIG9uZSBoYW5kbGVyLCByZW1vdmVkIG9uIHVubW91bnQgLyB2aWV3IGNoYW5nZVxyXG4gIHVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICBpZiAoIWptdj8udmlldykgcmV0dXJuXHJcbiAgICBjb25zdCBoYW5kbGUgPSBqbXYudmlldy5vbignY2xpY2snLCAoZXZ0OiBhbnkpID0+IHtcclxuICAgICAgaWYgKCFhcm1pbmdSZWYuY3VycmVudCkgcmV0dXJuXHJcbiAgICAgIGV2dC5zdG9wUHJvcGFnYXRpb24oKVxyXG4gICAgICBzZXRBcm1pbmcoZmFsc2UpXHJcbiAgICAgIGNvbnN0IHB0ID0gZXZ0Lm1hcFBvaW50XHJcbiAgICAgIGlmICghcHQpIHJldHVyblxyXG4gICAgICBjb25zdCBsYXQgPSBwdC5sYXRpdHVkZSA/PyBwdC55XHJcbiAgICAgIGNvbnN0IGxvbiA9IHB0LmxvbmdpdHVkZSA/PyBwdC54XHJcbiAgICAgIHZvaWQgcnVuQXQoam12LnZpZXcgYXMgX19lc3JpLk1hcFZpZXcsIGxhdCwgbG9uKVxyXG4gICAgfSlcclxuICAgIGNsaWNrUmVmLmN1cnJlbnQgPSBoYW5kbGVcclxuICAgIHJldHVybiAoKSA9PiB7XHJcbiAgICAgIGhhbmRsZS5yZW1vdmUoKVxyXG4gICAgICBjbGlja1JlZi5jdXJyZW50ID0gbnVsbFxyXG4gICAgfVxyXG4gIH0sIFtqbXYsIHJ1bkF0XSlcclxuXHJcbiAgLy8gYXJyb3dzIGFyZSBzaXplZCBpbiBzY3JlZW4gcGl4ZWxzLCBzbyB6b29taW5nIG11c3QgcmVidWlsZCB0aGVtXHJcbiAgdXNlRWZmZWN0KCgpID0+IHtcclxuICAgIGlmICgham12Py52aWV3KSByZXR1cm5cclxuICAgIGxldCB0aW1lcjogYW55ID0gbnVsbFxyXG4gICAgY29uc3QgaCA9IHdhdGNoKCgpID0+IGptdi52aWV3LnJlc29sdXRpb24sICgpID0+IHtcclxuICAgICAgaWYgKCFyZXN1bHRSZWYuY3VycmVudCkgcmV0dXJuXHJcbiAgICAgIGNsZWFyVGltZW91dCh0aW1lcilcclxuICAgICAgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcclxuICAgICAgICBpZiAocmVzdWx0UmVmLmN1cnJlbnQpIGRyYXcoam12LnZpZXcgYXMgX19lc3JpLk1hcFZpZXcsIHJlc3VsdFJlZi5jdXJyZW50KVxyXG4gICAgICB9LCAxMjApXHJcbiAgICB9KVxyXG4gICAgcmV0dXJuICgpID0+IHsgY2xlYXJUaW1lb3V0KHRpbWVyKTsgaC5yZW1vdmUoKSB9XHJcbiAgfSwgW2ptdiwgZHJhd10pXHJcblxyXG4gIC8vIHRlYXJkb3duOiBhYm9ydCBJL08sIGRyb3AgdGhlIGdyYXBoaWNzIGxheWVyXHJcbiAgdXNlRWZmZWN0KCgpID0+IHtcclxuICAgIHJldHVybiAoKSA9PiB7XHJcbiAgICAgIGFib3J0UmVmLmN1cnJlbnQ/LmFib3J0KClcclxuICAgICAgY2xpY2tSZWYuY3VycmVudD8ucmVtb3ZlKClcclxuICAgICAgY29uc3QgbGF5ZXIgPSBsYXllclJlZi5jdXJyZW50XHJcbiAgICAgIGlmIChsYXllcikge1xyXG4gICAgICAgIHRyeSB7XHJcbiAgICAgICAgICBsYXllci5yZW1vdmVBbGwoKVxyXG4gICAgICAgICAgOyhsYXllciBhcyBhbnkpLm1hcD8ucmVtb3ZlPy4obGF5ZXIpXHJcbiAgICAgICAgICBqbXY/LnZpZXc/Lm1hcD8ucmVtb3ZlKGxheWVyKVxyXG4gICAgICAgICAgbGF5ZXIuZGVzdHJveT8uKClcclxuICAgICAgICB9IGNhdGNoIChlKSB7IC8qIHZpZXcgYWxyZWFkeSBnb25lICovIH1cclxuICAgICAgICBsYXllclJlZi5jdXJyZW50ID0gbnVsbFxyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgcmVhY3QtaG9va3MvZXhoYXVzdGl2ZS1kZXBzXHJcbiAgfSwgW10pXHJcblxyXG4gIGNvbnN0IG9uQ2xlYXIgPSAoKSA9PiB7XHJcbiAgICBhYm9ydFJlZi5jdXJyZW50Py5hYm9ydCgpXHJcbiAgICBhYm9ydFJlZi5jdXJyZW50ID0gbnVsbFxyXG4gICAgY2xlYXJHcmFwaGljcygpXHJcbiAgICByZXN1bHRSZWYuY3VycmVudCA9IG51bGxcclxuICAgIHNldFJlc3VsdChudWxsKVxyXG4gICAgc2V0RXJyKG51bGwpXHJcbiAgICBzZXRCdXN5KGZhbHNlKVxyXG4gICAgc2V0QXJtaW5nKGZhbHNlKVxyXG4gICAgc2V0U3RhdHVzKCdDbGljayBcIlNldCByZWxlYXNlIHBvaW50XCIsIHRoZW4gY2xpY2sgdGhlIG1hcC4nKVxyXG4gIH1cclxuXHJcbiAgY29uc3QgaW1wZXJpYWwgPSB1bml0cyA9PT0gJ2ltcGVyaWFsJ1xyXG4gIGNvbnN0IGVsZXYgPSByZXN1bHQ/LmNlbnRlckVsZXZNXHJcbiAgY29uc3QgYmFkZ2UgPSByZXN1bHQgPyBiYWRnZUZvcihyZXN1bHQpIDogbnVsbFxyXG4gIGNvbnN0IHByaW1hcnkgPSByZXN1bHQ/LnByaW1hcnlcclxuICBjb25zdCBzcmNSZXMgPSByZXN1bHQ/LnJhZGlpLmZpbmQociA9PiByLnJlc29sdXRpb25NICE9IG51bGwpPy5yZXNvbHV0aW9uTSA/PyBudWxsXHJcblxyXG4gIHJldHVybiAoXHJcbiAgICA8ZGl2IGNsYXNzTmFtZT1cImppbXUtd2lkZ2V0XCIgc3R5bGU9e3sgcGFkZGluZzogMTAsIG92ZXJmbG93OiAnYXV0bycsIGZvbnRTaXplOiAxMywgY29sb3I6ICcjZTllYWVhJywgYmFja2dyb3VuZDogUkFQSURTX0dSQVksIGhlaWdodDogJzEwMCUnIH19PlxyXG4gICAgICB7bWFwQmluZGluZ31cclxuICAgICAge21hcFdhcm5pbmd9XHJcblxyXG4gICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiA2LCBtYXJnaW5Cb3R0b206IDggfX0+XHJcbiAgICAgICAgPGJ1dHRvblxyXG4gICAgICAgICAgb25DbGljaz17KCkgPT4geyBzZXRBcm1pbmcoYSA9PiAhYSkgfX1cclxuICAgICAgICAgIGRpc2FibGVkPXsham12IHx8IGJ1c3l9XHJcbiAgICAgICAgICBzdHlsZT17e1xyXG4gICAgICAgICAgICBmbGV4OiAxLCBwYWRkaW5nOiAnN3B4IDEwcHgnLCBjdXJzb3I6ICdwb2ludGVyJywgYm9yZGVyUmFkaXVzOiAzLFxyXG4gICAgICAgICAgICBib3JkZXI6ICcxcHggc29saWQgJyArIChhcm1pbmcgPyBDUklNU09OIDogJyM4YjhmOGYnKSxcclxuICAgICAgICAgICAgYmFja2dyb3VuZDogYXJtaW5nID8gQ1JJTVNPTiA6ICd0cmFuc3BhcmVudCcsXHJcbiAgICAgICAgICAgIGNvbG9yOiAnI2ZmZicsIGZvbnRXZWlnaHQ6IDYwMCwgbGV0dGVyU3BhY2luZzogMC4zLFxyXG4gICAgICAgICAgICB0ZXh0VHJhbnNmb3JtOiAndXBwZXJjYXNlJywgZm9udFNpemU6IDExXHJcbiAgICAgICAgICB9fVxyXG4gICAgICAgID5cclxuICAgICAgICAgIHthcm1pbmcgPyAnQ2xpY2sgdGhlIG1hcOKApicgOiAnU2V0IHJlbGVhc2UgcG9pbnQnfVxyXG4gICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICAgIDxidXR0b25cclxuICAgICAgICAgIG9uQ2xpY2s9e29uQ2xlYXJ9XHJcbiAgICAgICAgICBzdHlsZT17e1xyXG4gICAgICAgICAgICBwYWRkaW5nOiAnN3B4IDEwcHgnLCBjdXJzb3I6ICdwb2ludGVyJywgYm9yZGVyUmFkaXVzOiAzLFxyXG4gICAgICAgICAgICBib3JkZXI6ICcxcHggc29saWQgIzhiOGY4ZicsIGJhY2tncm91bmQ6ICd0cmFuc3BhcmVudCcsIGNvbG9yOiAnI2ZmZicsXHJcbiAgICAgICAgICAgIHRleHRUcmFuc2Zvcm06ICd1cHBlcmNhc2UnLCBmb250U2l6ZTogMTEsIGxldHRlclNwYWNpbmc6IDAuM1xyXG4gICAgICAgICAgfX1cclxuICAgICAgICA+Q2xlYXI8L2J1dHRvbj5cclxuICAgICAgPC9kaXY+XHJcblxyXG4gICAgICA8ZGl2IHN0eWxlPXt7IGRpc3BsYXk6ICdmbGV4JywgZ2FwOiAxMCwgYWxpZ25JdGVtczogJ2NlbnRlcicsIG1hcmdpbkJvdHRvbTogOCwgZm9udFNpemU6IDExLCBjb2xvcjogJyNiOGJjYmMnIH19PlxyXG4gICAgICAgIDxzcGFuPlVuaXRzPC9zcGFuPlxyXG4gICAgICAgIDxsYWJlbCBzdHlsZT17eyBjdXJzb3I6ICdwb2ludGVyJyB9fT5cclxuICAgICAgICAgIDxpbnB1dCB0eXBlPVwicmFkaW9cIiBjaGVja2VkPXtpbXBlcmlhbH0gb25DaGFuZ2U9eygpID0+IHsgc2V0VW5pdHMoJ2ltcGVyaWFsJykgfX0gLz4gZnQgLyAlIGdyYWRlXHJcbiAgICAgICAgPC9sYWJlbD5cclxuICAgICAgICA8bGFiZWwgc3R5bGU9e3sgY3Vyc29yOiAncG9pbnRlcicgfX0+XHJcbiAgICAgICAgICA8aW5wdXQgdHlwZT1cInJhZGlvXCIgY2hlY2tlZD17IWltcGVyaWFsfSBvbkNoYW5nZT17KCkgPT4geyBzZXRVbml0cygnbWV0cmljJykgfX0gLz4gbVxyXG4gICAgICAgIDwvbGFiZWw+XHJcbiAgICAgIDwvZGl2PlxyXG5cclxuICAgICAgeyFqbXYgJiYgPGRpdiBzdHlsZT17eyBjb2xvcjogJyNkOWEnLCBmb250U2l6ZTogMTIgfX0+Tm8gbWFwIGNvbm5lY3RlZCDigJQgc2V0IG9uZSBpbiB0aGUgd2lkZ2V0IHNldHRpbmdzLjwvZGl2Pn1cclxuICAgICAge2J1c3kgJiYgPGRpdiBzdHlsZT17eyBjb2xvcjogJyNiOGJjYmMnIH19PlNhbXBsaW5nIGVsZXZhdGlvbuKApjwvZGl2Pn1cclxuICAgICAgeyFidXN5ICYmIHN0YXR1cyAmJiA8ZGl2IHN0eWxlPXt7IGNvbG9yOiAnI2I4YmNiYycgfX0+e3N0YXR1c308L2Rpdj59XHJcbiAgICAgIHtlcnIgJiYgKFxyXG4gICAgICAgIDxkaXYgc3R5bGU9e3sgYmFja2dyb3VuZDogJyM1YTFmMjEnLCBib3JkZXI6ICcxcHggc29saWQgJyArIENSSU1TT04sIHBhZGRpbmc6IDgsIGJvcmRlclJhZGl1czogMywgbWFyZ2luQm90dG9tOiA4IH19PlxyXG4gICAgICAgICAge2Vycn1cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgKX1cclxuXHJcbiAgICAgIHtyZXN1bHQgJiYgKFxyXG4gICAgICAgIDxkaXY+XHJcbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7XHJcbiAgICAgICAgICAgIGJhY2tncm91bmQ6IGJhZGdlLmNvbG9yLCBjb2xvcjogJyNmZmYnLCBwYWRkaW5nOiAnNXB4IDhweCcsIGJvcmRlclJhZGl1czogMyxcclxuICAgICAgICAgICAgZm9udFdlaWdodDogNzAwLCBmb250U2l6ZTogMTEsIGxldHRlclNwYWNpbmc6IDAuNSwgbWFyZ2luQm90dG9tOiA2XHJcbiAgICAgICAgICB9fT5cclxuICAgICAgICAgICAge2JhZGdlLmxhYmVsfVxyXG4gICAgICAgICAgICB7cmVzdWx0LmFncmVlbWVudC5tYXhEaWZmRGVnICE9IG51bGwgJiYgcmVzdWx0LmFncmVlbWVudC5jb21wYXJlZFJhZGlpLmxlbmd0aCA+IDEgJiZcclxuICAgICAgICAgICAgICA8c3BhbiBzdHlsZT17eyBmb250V2VpZ2h0OiA0MDAgfX0+IMK3IHNwcmVhZCB7cmVzdWx0LmFncmVlbWVudC5tYXhEaWZmRGVnLnRvRml4ZWQoMCl9wrA8L3NwYW4+fVxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMiwgY29sb3I6ICcjYzljY2NjJywgbWFyZ2luQm90dG9tOiAxMCB9fT57YmFkZ2UuYmx1cmJ9PC9kaXY+XHJcblxyXG4gICAgICAgICAge3ByaW1hcnlcclxuICAgICAgICAgICAgPyAoXHJcbiAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBib3JkZXJUb3A6ICcxcHggc29saWQgIzU1NScsIGJvcmRlckJvdHRvbTogJzFweCBzb2xpZCAjNTU1JywgcGFkZGluZzogJzhweCAwJywgbWFyZ2luQm90dG9tOiA4IH19PlxyXG4gICAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMjYsIGZvbnRXZWlnaHQ6IDcwMCwgY29sb3I6ICcjZmZmJywgbGluZUhlaWdodDogMS4xIH19PlxyXG4gICAgICAgICAgICAgICAgICB7KHByaW1hcnkuYXppbXV0aCBhcyBudW1iZXIpLnRvRml4ZWQoMCl9wrAgPHNwYW4gc3R5bGU9e3sgZm9udFNpemU6IDE4LCBjb2xvcjogJyNjOWNjY2MnIH19PntwcmltYXJ5LmNhcmRpbmFsfTwvc3Bhbj5cclxuICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgPGRpdiBzdHlsZT17eyBmb250U2l6ZTogMTIsIGNvbG9yOiAnI2M5Y2NjYycsIG1hcmdpblRvcDogMiB9fT5cclxuICAgICAgICAgICAgICAgICAgZG93bmdyYWRpZW50IGF0IHtwcmltYXJ5LnJhZGl1c019IG0gwrcgeyhwcmltYXJ5LnNsb3BlUGN0IGFzIG51bWJlcikudG9GaXhlZCgxKX0lIGdyYWRlXHJcbiAgICAgICAgICAgICAgICAgICh7KHByaW1hcnkuc2xvcGVEZWcgYXMgbnVtYmVyKS50b0ZpeGVkKDEpfcKwKVxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgKVxyXG4gICAgICAgICAgICA6IChcclxuICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGJvcmRlclRvcDogJzFweCBzb2xpZCAjNTU1JywgYm9yZGVyQm90dG9tOiAnMXB4IHNvbGlkICM1NTUnLCBwYWRkaW5nOiAnOHB4IDAnLCBtYXJnaW5Cb3R0b206IDgsIGNvbG9yOiAnI2UwYicgfX0+XHJcbiAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxNiwgZm9udFdlaWdodDogNzAwLCBjb2xvcjogJyNmZmYnIH19PkluZGV0ZXJtaW5hdGU8L2Rpdj5cclxuICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDEyLCBjb2xvcjogJyNjOWNjY2MnIH19Pk5vIGFycm93IGRyYXduIOKAlCBzZWUgcGVyLXJhZGl1cyBkZXRhaWwgYmVsb3cuPC9kaXY+XHJcbiAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgKX1cclxuXHJcbiAgICAgICAgICA8dGFibGUgc3R5bGU9e3sgd2lkdGg6ICcxMDAlJywgYm9yZGVyQ29sbGFwc2U6ICdjb2xsYXBzZScsIGZvbnRTaXplOiAxMiwgbWFyZ2luQm90dG9tOiA4IH19PlxyXG4gICAgICAgICAgICA8dGhlYWQ+XHJcbiAgICAgICAgICAgICAgPHRyIHN0eWxlPXt7IGNvbG9yOiAnIzlmYTNhMycsIHRleHRBbGlnbjogJ2xlZnQnIH19PlxyXG4gICAgICAgICAgICAgICAgPHRoIHN0eWxlPXt7IHBhZGRpbmc6ICcycHggNHB4JyB9fT5SYWRpdXM8L3RoPlxyXG4gICAgICAgICAgICAgICAgPHRoIHN0eWxlPXt7IHBhZGRpbmc6ICcycHggNHB4JyB9fT5BemltdXRoPC90aD5cclxuICAgICAgICAgICAgICAgIDx0aCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcgfX0+R3JhZGU8L3RoPlxyXG4gICAgICAgICAgICAgICAgPHRoIHN0eWxlPXt7IHBhZGRpbmc6ICcycHggNHB4JyB9fT5SwrI8L3RoPlxyXG4gICAgICAgICAgICAgIDwvdHI+XHJcbiAgICAgICAgICAgIDwvdGhlYWQ+XHJcbiAgICAgICAgICAgIDx0Ym9keT5cclxuICAgICAgICAgICAgICB7cmVzdWx0LnJhZGlpLm1hcCgocjogUmFkaXVzUmVzdWx0KSA9PiAoXHJcbiAgICAgICAgICAgICAgICA8dHIga2V5PXtyLnJhZGl1c019IHN0eWxlPXt7IG9wYWNpdHk6IHIudXNhYmxlID8gMSA6IDAuNDUgfX0+XHJcbiAgICAgICAgICAgICAgICAgIDx0ZCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcgfX0+e3IucmFkaXVzTX0gbTwvdGQ+XHJcbiAgICAgICAgICAgICAgICAgIDx0ZCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcgfX0+XHJcbiAgICAgICAgICAgICAgICAgICAge3IuYXppbXV0aCA9PSBudWxsID8gJ+KAlCcgOiByLmF6aW11dGgudG9GaXhlZCgwKSArICfCsCAnICsgci5jYXJkaW5hbH1cclxuICAgICAgICAgICAgICAgICAgPC90ZD5cclxuICAgICAgICAgICAgICAgICAgPHRkIHN0eWxlPXt7IHBhZGRpbmc6ICcycHggNHB4JyB9fT5cclxuICAgICAgICAgICAgICAgICAgICB7ci5zbG9wZVBjdCA9PSBudWxsID8gJ+KAlCcgOiByLnNsb3BlUGN0LnRvRml4ZWQoMSkgKyAnJSd9XHJcbiAgICAgICAgICAgICAgICAgIDwvdGQ+XHJcbiAgICAgICAgICAgICAgICAgIDx0ZCBzdHlsZT17eyBwYWRkaW5nOiAnMnB4IDRweCcgfX0+XHJcbiAgICAgICAgICAgICAgICAgICAge3IucjIgPT0gbnVsbCA/ICdmbGF0JyA6IHIucjIudG9GaXhlZCgyKX1cclxuICAgICAgICAgICAgICAgICAgPC90ZD5cclxuICAgICAgICAgICAgICAgIDwvdHI+XHJcbiAgICAgICAgICAgICAgKSl9XHJcbiAgICAgICAgICAgIDwvdGJvZHk+XHJcbiAgICAgICAgICA8L3RhYmxlPlxyXG5cclxuICAgICAgICAgIHtyZXN1bHQucmFkaWkuZmlsdGVyKHIgPT4gIXIudXNhYmxlICYmIHIucmVhc29uKS5tYXAociA9PiAoXHJcbiAgICAgICAgICAgIDxkaXYga2V5PXsnd2h5JyArIHIucmFkaXVzTX0gc3R5bGU9e3sgZm9udFNpemU6IDExLCBjb2xvcjogJyNjOWEnLCBtYXJnaW5Cb3R0b206IDMgfX0+XHJcbiAgICAgICAgICAgICAgPGI+e3IucmFkaXVzTX0gbTo8L2I+IHtyLnJlYXNvbn1cclxuICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICApKX1cclxuXHJcbiAgICAgICAgICB7cmVzdWx0Lm5vdGVzLm1hcCgobiwgaSkgPT4gKFxyXG4gICAgICAgICAgICA8ZGl2IGtleT17J25vdGUnICsgaX0gc3R5bGU9e3sgZm9udFNpemU6IDExLCBjb2xvcjogJyNkOGIwNmEnLCBtYXJnaW5Ub3A6IDQgfX0+e259PC9kaXY+XHJcbiAgICAgICAgICApKX1cclxuXHJcbiAgICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMSwgY29sb3I6ICcjOWZhM2EzJywgbWFyZ2luVG9wOiAxMCwgbGluZUhlaWdodDogMS41IH19PlxyXG4gICAgICAgICAgICA8ZGl2PlxyXG4gICAgICAgICAgICAgIEVsZXZhdGlvbiBhdCBwb2ludDp7JyAnfVxyXG4gICAgICAgICAgICAgIHtlbGV2ID09IG51bGxcclxuICAgICAgICAgICAgICAgID8gJ+KAlCdcclxuICAgICAgICAgICAgICAgIDogaW1wZXJpYWxcclxuICAgICAgICAgICAgICAgICAgPyAoZWxldiAqIE1fVE9fRlQpLnRvRml4ZWQoMCkgKyAnIGZ0ICgnICsgZWxldi50b0ZpeGVkKDEpICsgJyBtKSdcclxuICAgICAgICAgICAgICAgICAgOiBlbGV2LnRvRml4ZWQoMSkgKyAnIG0gKCcgKyAoZWxldiAqIE1fVE9fRlQpLnRvRml4ZWQoMCkgKyAnIGZ0KSd9XHJcbiAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICA8ZGl2PlNvdXJjZToge3NvdXJjZUxhYmVsKHNyY1Jlcyl9PC9kaXY+XHJcbiAgICAgICAgICAgIDxkaXY+e3Jlc3VsdC5sYXQudG9GaXhlZCg1KX0sIHtyZXN1bHQubG9uLnRvRml4ZWQoNSl9PC9kaXY+XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgKX1cclxuXHJcbiAgICAgIHsvKiBQZXJzaXN0ZW50LCBub24tZGlzbWlzc2libGUuIEEgdG9wb2dyYXBoaWMgYXJyb3cgaXMgbm90IGEgZmxvdyBwYXRoLiAqL31cclxuICAgICAgPGRpdiBzdHlsZT17e1xyXG4gICAgICAgIG1hcmdpblRvcDogMTIsIHBhZGRpbmdUb3A6IDgsIGJvcmRlclRvcDogJzFweCBzb2xpZCAjNTU1JyxcclxuICAgICAgICBmb250U2l6ZTogMTAuNSwgY29sb3I6ICcjYThhY2FjJywgbGluZUhlaWdodDogMS40NVxyXG4gICAgICB9fT5cclxuICAgICAgICBTdXJmYWNlIHRvcG9ncmFwaHkgb25seS4gPGI+Tm90IGh5ZHJvLWVuZm9yY2VkPC9iPiDigJQgY3VsdmVydHMsIGRpdGNoZXMgYW5kXHJcbiAgICAgICAgZHJhaW5zIGFyZSBub3QgbW9kZWxsZWQsIGFuZCB0aGUgREVNIGlzIGJhcmUgZWFydGggZnJvbSBhIHBhc3QgZmxpZ2h0IGRhdGUsXHJcbiAgICAgICAgc28gcmVjZW50IGdyYWRpbmcsIHNwb2lsIHBpbGVzIGFuZCBiZXJtcyBhcmUgaW52aXNpYmxlLiBTY3JlZW5pbmcgYWlkIGZvclxyXG4gICAgICAgIGluaXRpYWwgZGlyZWN0aW9uIG9ubHk7IHZlcmlmeSBvbiB0aGUgZ3JvdW5kIGJlZm9yZSBzaXRpbmcgY29udGFpbm1lbnQuXHJcbiAgICAgIDwvZGl2PlxyXG4gICAgPC9kaXY+XHJcbiAgKVxyXG59XHJcblxyXG5mdW5jdGlvbiBoZXhUb1JnYiAoaGV4OiBzdHJpbmcpOiBudW1iZXJbXSB7XHJcbiAgcmV0dXJuIFtcclxuICAgIHBhcnNlSW50KGhleC5zbGljZSgxLCAzKSwgMTYpLFxyXG4gICAgcGFyc2VJbnQoaGV4LnNsaWNlKDMsIDUpLCAxNiksXHJcbiAgICBwYXJzZUludChoZXguc2xpY2UoNSwgNyksIDE2KVxyXG4gIF1cclxufVxyXG5cclxuZXhwb3J0IGRlZmF1bHQgV2lkZ2V0XHJcblxuIGV4cG9ydCBmdW5jdGlvbiBfX3NldF93ZWJwYWNrX3B1YmxpY19wYXRoX18odXJsKSB7IF9fd2VicGFja19wdWJsaWNfcGF0aF9fID0gdXJsIH0iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=