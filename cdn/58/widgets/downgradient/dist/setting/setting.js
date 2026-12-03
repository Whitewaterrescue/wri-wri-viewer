System.register(["jimu-core/emotion","jimu-core","jimu-ui/advanced/setting-components","jimu-ui"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_core__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__ = {};
	var __WEBPACK_EXTERNAL_MODULE_jimu_ui__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE__emotion_react_jsx_runtime__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_core__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_jimu_ui__, "__esModule", { value: true });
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
				__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_jimu_ui__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_jimu_ui__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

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

/***/ "jimu-ui"
/*!**************************!*\
  !*** external "jimu-ui" ***!
  \**************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_ui__;

/***/ },

/***/ "jimu-ui/advanced/setting-components"
/*!******************************************************!*\
  !*** external "jimu-ui/advanced/setting-components" ***!
  \******************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_jimu_ui_advanced_setting_components__;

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
/*!**********************************************************************!*\
  !*** ./your-extensions/widgets/downgradient/src/setting/setting.tsx ***!
  \**********************************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   __set_webpack_public_path__: () => (/* binding */ __set_webpack_public_path__),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "@emotion/react/jsx-runtime");
/* harmony import */ var jimu_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jimu-core */ "jimu-core");
/* harmony import */ var jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jimu-ui/advanced/setting-components */ "jimu-ui/advanced/setting-components");
/* harmony import */ var jimu_ui__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! jimu-ui */ "jimu-ui");

/**
 * Downgradient Direction widget — settings panel.
 * Map selector, the three sample radii, and the trust gates.
 */



const Setting = (props) => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
    const { config, id, onSettingChange } = props;
    const cfgRef = jimu_core__WEBPACK_IMPORTED_MODULE_1__.React.useRef(config);
    cfgRef.current = config;
    const set = (key, value) => {
        const next = cfgRef.current.set(key, value);
        cfgRef.current = next;
        onSettingChange({ id, config: next });
    };
    const radii = (((_a = config.radiiM) === null || _a === void 0 ? void 0 : _a.asMutable) ? config.radiiM.asMutable() : config.radiiM) || [5, 15, 50];
    const setRadius = (i, v) => {
        const next = radii.slice();
        next[i] = v;
        // finest first — analyze() leads with the first usable radius
        set('radiiM', next.slice().sort((a, b) => a - b));
    };
    return ((0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { className: "jimu-widget-setting", style: { fontSize: 13 }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "Map", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.MapWidgetSelector, { useMapWidgetIds: props.useMapWidgetIds, onSelect: (useMapWidgetIds) => { onSettingChange({ id, useMapWidgetIds }); } }) }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "Sample radii (m)", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Fine", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { size: "sm", min: 1, max: 500, value: radii[0], onChange: (v) => { setRadius(0, v); } }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Mid", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { size: "sm", min: 1, max: 500, value: radii[1], onChange: (v) => { setRadius(1, v); } }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Coarse", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { size: "sm", min: 1, max: 2000, value: radii[2], onChange: (v) => { setRadius(2, v); } }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Samples per ring", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { size: "sm", min: 6, max: 64, value: (_b = config.samplesPerRing) !== null && _b !== void 0 ? _b : 16, onChange: (v) => { set('samplesPerRing', v); } }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { fontSize: 11, color: '#666', padding: '2px 4px' }, children: "A ring whose diameter spans under 2 DEM cells is dropped \u2014 it re-reads the cells the next ring up already covers, so it would inflate the agreement badge rather than confirm it. 3DEP is 1 m where lidar exists, ~10 m otherwise." })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "Trust gates", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Flat below (% grade)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { size: "sm", min: 0, max: 20, step: 0.1, value: (_c = config.flatPct) !== null && _c !== void 0 ? _c : 1.0, onChange: (v) => { set('flatPct', v); } }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Noise factor", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { size: "sm", min: 0, max: 10, step: 0.5, value: (_d = config.noiseFactor) !== null && _d !== void 0 ? _d : 3, onChange: (v) => { set('noiseFactor', v); } }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Min DEM cells across ring", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { size: "sm", min: 1, max: 8, step: 0.5, value: (_e = config.minDemPixelsAcross) !== null && _e !== void 0 ? _e : 2, onChange: (v) => { set('minDemPixelsAcross', v); } }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Ditch scale (m)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { size: "sm", min: 1, max: 100, value: (_f = config.ditchScaleM) !== null && _f !== void 0 ? _f : 10, onChange: (v) => { set('ditchScaleM', v); } }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", { style: { fontSize: 11, color: '#666', padding: '2px 4px' }, children: ["Ring relief must exceed ", (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("i", { children: "noise factor" }), " \u00D7 the DEM's vertical noise before a direction is reported. This is what stops a high R\u00B2 fit to 10 cm of lidar noise from drawing a confident arrow on flat ground. If no usable radius is at or below ", (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("i", { children: "ditch scale" }), ", a CONSISTENT result is reported as landform-only \u2014 the ditch was never sampled."] })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "Agreement thresholds (deg)", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Consistent below", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { size: "sm", min: 1, max: 180, value: (_g = config.consistentDeg) !== null && _g !== void 0 ? _g : 15, onChange: (v) => { set('consistentDeg', v); } }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Divergent above", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { size: "sm", min: 1, max: 180, value: (_h = config.scaleDependentDeg) !== null && _h !== void 0 ? _h : 45, onChange: (v) => { set('scaleDependentDeg', v); } }) })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "Display", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Arrow length (px)", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.NumericInput, { size: "sm", min: 20, max: 400, value: (_j = config.arrowLengthPx) !== null && _j !== void 0 ? _j : 78, onChange: (v) => { set('arrowLengthPx', v); } }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { label: "Units", children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.Select, { size: "sm", value: (_k = config.units) !== null && _k !== void 0 ? _k : 'imperial', onChange: (e) => { set('units', e.target.value); }, children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.Option, { value: "imperial", children: "ft / % grade" }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.Option, { value: "metric", children: "metric" })] }) })] }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingSection, { title: "Elevation service", children: [(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui_advanced_setting_components__WEBPACK_IMPORTED_MODULE_2__.SettingRow, { children: (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(jimu_ui__WEBPACK_IMPORTED_MODULE_3__.TextInput, { size: "sm", style: { width: '100%' }, placeholder: "USGS 3DEP (default)", defaultValue: (_l = config.elevationServiceUrl) !== null && _l !== void 0 ? _l : '', onAcceptValue: (v) => { set('elevationServiceUrl', v || undefined); } }) }), (0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", { style: { fontSize: 11, color: '#666', padding: '2px 4px' }, children: "Leave blank for USGS 3DEP \u2014 public, no token, no credits, and it covers all of North America including BC and Alberta at 30 m." })] })] }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Setting);
function __set_webpack_public_path__(url) { __webpack_require__.p = url; }

})();

/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoid2lkZ2V0cy9kb3duZ3JhZGllbnQvZGlzdC9zZXR0aW5nL3NldHRpbmcuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsdUQ7Ozs7Ozs7Ozs7O0FDQUEsd0U7Ozs7Ozs7Ozs7O0FDQUEscUQ7Ozs7Ozs7Ozs7O0FDQUEsaUY7Ozs7OztVQ0FBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7O1VBRUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7Ozs7O1dDNUJBO1dBQ0E7V0FDQTtXQUNBO1dBQ0EseUNBQXlDLHdDQUF3QztXQUNqRjtXQUNBO1dBQ0EsRTs7Ozs7V0NQQSx3Rjs7Ozs7V0NBQTtXQUNBO1dBQ0E7V0FDQSx1REFBdUQsaUJBQWlCO1dBQ3hFO1dBQ0EsZ0RBQWdELGFBQWE7V0FDN0QsRTs7Ozs7V0NOQSwyQjs7Ozs7Ozs7OztBQ0FBOzs7S0FHSztBQUNMLHFCQUF1QixHQUFHLE1BQU0sQ0FBQyxVQUFVLENBQUMsT0FBTzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNKbkQ7OztHQUdHO0FBQzhCO0FBRWtFO0FBQ2xDO0FBR2pFLE1BQU0sT0FBTyxHQUFHLENBQUMsS0FBc0MsRUFBRSxFQUFFOztJQUN6RCxNQUFNLEVBQUUsTUFBTSxFQUFFLEVBQUUsRUFBRSxlQUFlLEVBQUUsR0FBRyxLQUFLO0lBQzdDLE1BQU0sTUFBTSxHQUFHLDRDQUFLLENBQUMsTUFBTSxDQUFDLE1BQU0sQ0FBQztJQUNuQyxNQUFNLENBQUMsT0FBTyxHQUFHLE1BQU07SUFFdkIsTUFBTSxHQUFHLEdBQUcsQ0FBQyxHQUFXLEVBQUUsS0FBVSxFQUFFLEVBQUU7UUFDdEMsTUFBTSxJQUFJLEdBQUcsTUFBTSxDQUFDLE9BQU8sQ0FBQyxHQUFHLENBQUMsR0FBRyxFQUFFLEtBQUssQ0FBQztRQUMzQyxNQUFNLENBQUMsT0FBTyxHQUFHLElBQUk7UUFDckIsZUFBZSxDQUFDLEVBQUUsRUFBRSxFQUFFLE1BQU0sRUFBRSxJQUFJLEVBQUUsQ0FBQztJQUN2QyxDQUFDO0lBRUQsTUFBTSxLQUFLLEdBQUcsQ0FBQyxhQUFNLENBQUMsTUFBTSwwQ0FBRSxTQUFTLEVBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxNQUFNLENBQUMsU0FBUyxFQUFFLENBQUMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxNQUFNLENBQWEsSUFBSSxDQUFDLENBQUMsRUFBRSxFQUFFLEVBQUUsRUFBRSxDQUFDO0lBQy9HLE1BQU0sU0FBUyxHQUFHLENBQUMsQ0FBUyxFQUFFLENBQVMsRUFBRSxFQUFFO1FBQ3pDLE1BQU0sSUFBSSxHQUFHLEtBQUssQ0FBQyxLQUFLLEVBQUU7UUFDMUIsSUFBSSxDQUFDLENBQUMsQ0FBQyxHQUFHLENBQUM7UUFDWCw4REFBOEQ7UUFDOUQsR0FBRyxDQUFDLFFBQVEsRUFBRSxJQUFJLENBQUMsS0FBSyxFQUFFLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDO0lBQ25ELENBQUM7SUFFRCxPQUFPLENBQ0wsMEVBQUssU0FBUyxFQUFDLHFCQUFxQixFQUFDLEtBQUssRUFBRSxFQUFFLFFBQVEsRUFBRSxFQUFFLEVBQUUsYUFDMUQsZ0VBQUMsK0VBQWMsSUFBQyxLQUFLLEVBQUMsS0FBSyxZQUN6QixnRUFBQywyRUFBVSxjQUNULGdFQUFDLGtGQUFpQixJQUNoQixlQUFlLEVBQUUsS0FBSyxDQUFDLGVBQWUsRUFDdEMsUUFBUSxFQUFFLENBQUMsZUFBeUIsRUFBRSxFQUFFLEdBQUcsZUFBZSxDQUFDLEVBQUUsRUFBRSxFQUFFLGVBQWUsRUFBRSxDQUFDLEVBQUMsQ0FBQyxHQUNyRixHQUNTLEdBQ0UsRUFFakIsaUVBQUMsK0VBQWMsSUFBQyxLQUFLLEVBQUMsa0JBQWtCLGFBQ3RDLGdFQUFDLDJFQUFVLElBQUMsS0FBSyxFQUFDLE1BQU0sWUFDdEIsZ0VBQUMsaURBQVksSUFBQyxJQUFJLEVBQUMsSUFBSSxFQUFDLEdBQUcsRUFBRSxDQUFDLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxLQUFLLEVBQUUsS0FBSyxDQUFDLENBQUMsQ0FBQyxFQUFFLFFBQVEsRUFBRSxDQUFDLENBQVMsRUFBRSxFQUFFLEdBQUcsU0FBUyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsRUFBQyxDQUFDLEdBQUksR0FDaEcsRUFDYixnRUFBQywyRUFBVSxJQUFDLEtBQUssRUFBQyxLQUFLLFlBQ3JCLGdFQUFDLGlEQUFZLElBQUMsSUFBSSxFQUFDLElBQUksRUFBQyxHQUFHLEVBQUUsQ0FBQyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLEtBQUssQ0FBQyxDQUFDLENBQUMsRUFBRSxRQUFRLEVBQUUsQ0FBQyxDQUFTLEVBQUUsRUFBRSxHQUFHLFNBQVMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLEVBQUMsQ0FBQyxHQUFJLEdBQ2hHLEVBQ2IsZ0VBQUMsMkVBQVUsSUFBQyxLQUFLLEVBQUMsUUFBUSxZQUN4QixnRUFBQyxpREFBWSxJQUFDLElBQUksRUFBQyxJQUFJLEVBQUMsR0FBRyxFQUFFLENBQUMsRUFBRSxHQUFHLEVBQUUsSUFBSSxFQUFFLEtBQUssRUFBRSxLQUFLLENBQUMsQ0FBQyxDQUFDLEVBQUUsUUFBUSxFQUFFLENBQUMsQ0FBUyxFQUFFLEVBQUUsR0FBRyxTQUFTLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxFQUFDLENBQUMsR0FBSSxHQUNqRyxFQUNiLGdFQUFDLDJFQUFVLElBQUMsS0FBSyxFQUFDLGtCQUFrQixZQUNsQyxnRUFBQyxpREFBWSxJQUNYLElBQUksRUFBQyxJQUFJLEVBQUMsR0FBRyxFQUFFLENBQUMsRUFBRSxHQUFHLEVBQUUsRUFBRSxFQUFFLEtBQUssRUFBRSxZQUFNLENBQUMsY0FBYyxtQ0FBSSxFQUFFLEVBQzdELFFBQVEsRUFBRSxDQUFDLENBQVMsRUFBRSxFQUFFLEdBQUcsR0FBRyxDQUFDLGdCQUFnQixFQUFFLENBQUMsQ0FBQyxFQUFDLENBQUMsR0FDckQsR0FDUyxFQUNiLHlFQUFLLEtBQUssRUFBRSxFQUFFLFFBQVEsRUFBRSxFQUFFLEVBQUUsS0FBSyxFQUFFLE1BQU0sRUFBRSxPQUFPLEVBQUUsU0FBUyxFQUFFLHdQQUt6RCxJQUNTLEVBRWpCLGlFQUFDLCtFQUFjLElBQUMsS0FBSyxFQUFDLGFBQWEsYUFDakMsZ0VBQUMsMkVBQVUsSUFBQyxLQUFLLEVBQUMsc0JBQXNCLFlBQ3RDLGdFQUFDLGlEQUFZLElBQ1gsSUFBSSxFQUFDLElBQUksRUFBQyxHQUFHLEVBQUUsQ0FBQyxFQUFFLEdBQUcsRUFBRSxFQUFFLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxLQUFLLEVBQUUsWUFBTSxDQUFDLE9BQU8sbUNBQUksR0FBRyxFQUNsRSxRQUFRLEVBQUUsQ0FBQyxDQUFTLEVBQUUsRUFBRSxHQUFHLEdBQUcsQ0FBQyxTQUFTLEVBQUUsQ0FBQyxDQUFDLEVBQUMsQ0FBQyxHQUM5QyxHQUNTLEVBQ2IsZ0VBQUMsMkVBQVUsSUFBQyxLQUFLLEVBQUMsY0FBYyxZQUM5QixnRUFBQyxpREFBWSxJQUNYLElBQUksRUFBQyxJQUFJLEVBQUMsR0FBRyxFQUFFLENBQUMsRUFBRSxHQUFHLEVBQUUsRUFBRSxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLFlBQU0sQ0FBQyxXQUFXLG1DQUFJLENBQUMsRUFDcEUsUUFBUSxFQUFFLENBQUMsQ0FBUyxFQUFFLEVBQUUsR0FBRyxHQUFHLENBQUMsYUFBYSxFQUFFLENBQUMsQ0FBQyxFQUFDLENBQUMsR0FDbEQsR0FDUyxFQUNiLGdFQUFDLDJFQUFVLElBQUMsS0FBSyxFQUFDLDJCQUEyQixZQUMzQyxnRUFBQyxpREFBWSxJQUNYLElBQUksRUFBQyxJQUFJLEVBQUMsR0FBRyxFQUFFLENBQUMsRUFBRSxHQUFHLEVBQUUsQ0FBQyxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLFlBQU0sQ0FBQyxrQkFBa0IsbUNBQUksQ0FBQyxFQUMxRSxRQUFRLEVBQUUsQ0FBQyxDQUFTLEVBQUUsRUFBRSxHQUFHLEdBQUcsQ0FBQyxvQkFBb0IsRUFBRSxDQUFDLENBQUMsRUFBQyxDQUFDLEdBQ3pELEdBQ1MsRUFDYixnRUFBQywyRUFBVSxJQUFDLEtBQUssRUFBQyxpQkFBaUIsWUFDakMsZ0VBQUMsaURBQVksSUFDWCxJQUFJLEVBQUMsSUFBSSxFQUFDLEdBQUcsRUFBRSxDQUFDLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxLQUFLLEVBQUUsWUFBTSxDQUFDLFdBQVcsbUNBQUksRUFBRSxFQUMzRCxRQUFRLEVBQUUsQ0FBQyxDQUFTLEVBQUUsRUFBRSxHQUFHLEdBQUcsQ0FBQyxhQUFhLEVBQUUsQ0FBQyxDQUFDLEVBQUMsQ0FBQyxHQUNsRCxHQUNTLEVBQ2IsMEVBQUssS0FBSyxFQUFFLEVBQUUsUUFBUSxFQUFFLEVBQUUsRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLE9BQU8sRUFBRSxTQUFTLEVBQUUseUNBQ3JDLGtHQUFtQix1TkFHUixpR0FBa0IsOEZBRWpELElBQ1MsRUFFakIsaUVBQUMsK0VBQWMsSUFBQyxLQUFLLEVBQUMsNEJBQTRCLGFBQ2hELGdFQUFDLDJFQUFVLElBQUMsS0FBSyxFQUFDLGtCQUFrQixZQUNsQyxnRUFBQyxpREFBWSxJQUNYLElBQUksRUFBQyxJQUFJLEVBQUMsR0FBRyxFQUFFLENBQUMsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEtBQUssRUFBRSxZQUFNLENBQUMsYUFBYSxtQ0FBSSxFQUFFLEVBQzdELFFBQVEsRUFBRSxDQUFDLENBQVMsRUFBRSxFQUFFLEdBQUcsR0FBRyxDQUFDLGVBQWUsRUFBRSxDQUFDLENBQUMsRUFBQyxDQUFDLEdBQ3BELEdBQ1MsRUFDYixnRUFBQywyRUFBVSxJQUFDLEtBQUssRUFBQyxpQkFBaUIsWUFDakMsZ0VBQUMsaURBQVksSUFDWCxJQUFJLEVBQUMsSUFBSSxFQUFDLEdBQUcsRUFBRSxDQUFDLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxLQUFLLEVBQUUsWUFBTSxDQUFDLGlCQUFpQixtQ0FBSSxFQUFFLEVBQ2pFLFFBQVEsRUFBRSxDQUFDLENBQVMsRUFBRSxFQUFFLEdBQUcsR0FBRyxDQUFDLG1CQUFtQixFQUFFLENBQUMsQ0FBQyxFQUFDLENBQUMsR0FDeEQsR0FDUyxJQUNFLEVBRWpCLGlFQUFDLCtFQUFjLElBQUMsS0FBSyxFQUFDLFNBQVMsYUFDN0IsZ0VBQUMsMkVBQVUsSUFBQyxLQUFLLEVBQUMsbUJBQW1CLFlBQ25DLGdFQUFDLGlEQUFZLElBQ1gsSUFBSSxFQUFDLElBQUksRUFBQyxHQUFHLEVBQUUsRUFBRSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsS0FBSyxFQUFFLFlBQU0sQ0FBQyxhQUFhLG1DQUFJLEVBQUUsRUFDOUQsUUFBUSxFQUFFLENBQUMsQ0FBUyxFQUFFLEVBQUUsR0FBRyxHQUFHLENBQUMsZUFBZSxFQUFFLENBQUMsQ0FBQyxFQUFDLENBQUMsR0FDcEQsR0FDUyxFQUNiLGdFQUFDLDJFQUFVLElBQUMsS0FBSyxFQUFDLE9BQU8sWUFDdkIsaUVBQUMsMkNBQU0sSUFDTCxJQUFJLEVBQUMsSUFBSSxFQUFDLEtBQUssRUFBRSxZQUFNLENBQUMsS0FBSyxtQ0FBSSxVQUFVLEVBQzNDLFFBQVEsRUFBRSxDQUFDLENBQU0sRUFBRSxFQUFFLEdBQUcsR0FBRyxDQUFDLE9BQU8sRUFBRSxDQUFDLENBQUMsTUFBTSxDQUFDLEtBQUssQ0FBQyxFQUFDLENBQUMsYUFFdEQsZ0VBQUMsMkNBQU0sSUFBQyxLQUFLLEVBQUMsVUFBVSw2QkFBc0IsRUFDOUMsZ0VBQUMsMkNBQU0sSUFBQyxLQUFLLEVBQUMsUUFBUSx1QkFBZ0IsSUFDL0IsR0FDRSxJQUNFLEVBRWpCLGlFQUFDLCtFQUFjLElBQUMsS0FBSyxFQUFDLG1CQUFtQixhQUN2QyxnRUFBQywyRUFBVSxjQUNULGdFQUFDLDhDQUFTLElBQ1IsSUFBSSxFQUFDLElBQUksRUFBQyxLQUFLLEVBQUUsRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLEVBQ2xDLFdBQVcsRUFBQyxxQkFBcUIsRUFDakMsWUFBWSxFQUFFLFlBQU0sQ0FBQyxtQkFBbUIsbUNBQUksRUFBRSxFQUM5QyxhQUFhLEVBQUUsQ0FBQyxDQUFTLEVBQUUsRUFBRSxHQUFHLEdBQUcsQ0FBQyxxQkFBcUIsRUFBRSxDQUFDLElBQUksU0FBUyxDQUFDLEVBQUMsQ0FBQyxHQUM1RSxHQUNTLEVBQ2IseUVBQUssS0FBSyxFQUFFLEVBQUUsUUFBUSxFQUFFLEVBQUUsRUFBRSxLQUFLLEVBQUUsTUFBTSxFQUFFLE9BQU8sRUFBRSxTQUFTLEVBQUUsb0pBR3pELElBQ1MsSUFDYixDQUNQO0FBQ0gsQ0FBQztBQUVELGlFQUFlLE9BQU87QUFFZCxTQUFTLDJCQUEyQixDQUFDLEdBQUcsSUFBSSxxQkFBdUIsR0FBRyxHQUFHLEVBQUMsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS1jb3JlXCIiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC9leHRlcm5hbCBzeXN0ZW0gXCJqaW11LWNvcmUvZW1vdGlvblwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS11aVwiIiwid2VicGFjazovL2V4Yi1jbGllbnQvZXh0ZXJuYWwgc3lzdGVtIFwiamltdS11aS9hZHZhbmNlZC9zZXR0aW5nLWNvbXBvbmVudHNcIiIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL2V4Yi1jbGllbnQvd2VicGFjay9ydW50aW1lL2hhc093blByb3BlcnR5IHNob3J0aGFuZCIsIndlYnBhY2s6Ly9leGItY2xpZW50L3dlYnBhY2svcnVudGltZS9tYWtlIG5hbWVzcGFjZSBvYmplY3QiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC93ZWJwYWNrL3J1bnRpbWUvcHVibGljUGF0aCIsIndlYnBhY2s6Ly9leGItY2xpZW50Ly4vamltdS1jb3JlL2xpYi9zZXQtcHVibGljLXBhdGgudHMiLCJ3ZWJwYWNrOi8vZXhiLWNsaWVudC8uL3lvdXItZXh0ZW5zaW9ucy93aWRnZXRzL2Rvd25ncmFkaWVudC9zcmMvc2V0dGluZy9zZXR0aW5nLnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfamltdV9jb3JlX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX19lbW90aW9uX3JlYWN0X2pzeF9ydW50aW1lX187IiwibW9kdWxlLmV4cG9ydHMgPSBfX1dFQlBBQ0tfRVhURVJOQUxfTU9EVUxFX2ppbXVfdWlfXzsiLCJtb2R1bGUuZXhwb3J0cyA9IF9fV0VCUEFDS19FWFRFUk5BTF9NT0RVTEVfamltdV91aV9hZHZhbmNlZF9zZXR0aW5nX2NvbXBvbmVudHNfXzsiLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG52YXIgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHR2YXIgY2FjaGVkTW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0aWYgKGNhY2hlZE1vZHVsZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGNhY2hlZE1vZHVsZS5leHBvcnRzO1xuXHR9XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBleGlzdHMgKGRldmVsb3BtZW50IG9ubHkpXG5cdGlmIChfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXSA9PT0gdW5kZWZpbmVkKSB7XG5cdFx0dmFyIGUgPSBuZXcgRXJyb3IoXCJDYW5ub3QgZmluZCBtb2R1bGUgJ1wiICsgbW9kdWxlSWQgKyBcIidcIik7XG5cdFx0ZS5jb2RlID0gJ01PRFVMRV9OT1RfRk9VTkQnO1xuXHRcdHRocm93IGU7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0obW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9ucyBmb3IgaGFybW9ueSBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSAoZXhwb3J0cywgZGVmaW5pdGlvbikgPT4ge1xuXHRmb3IodmFyIGtleSBpbiBkZWZpbml0aW9uKSB7XG5cdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGRlZmluaXRpb24sIGtleSkgJiYgIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBrZXkpKSB7XG5cdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywga2V5LCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZGVmaW5pdGlvbltrZXldIH0pO1xuXHRcdH1cblx0fVxufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSAob2JqLCBwcm9wKSA9PiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iaiwgcHJvcCkpIiwiLy8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5yID0gKGV4cG9ydHMpID0+IHtcblx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG5cdH1cblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbn07IiwiX193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjsiLCIvKipcclxuICogV2VicGFjayB3aWxsIHJlcGxhY2UgX193ZWJwYWNrX3B1YmxpY19wYXRoX18gd2l0aCBfX3dlYnBhY2tfcmVxdWlyZV9fLnAgdG8gc2V0IHRoZSBwdWJsaWMgcGF0aCBkeW5hbWljYWxseS5cclxuICogVGhlIHJlYXNvbiB3aHkgd2UgY2FuJ3Qgc2V0IHRoZSBwdWJsaWNQYXRoIGluIHdlYnBhY2sgY29uZmlnIGlzOiB3ZSBjaGFuZ2UgdGhlIHB1YmxpY1BhdGggd2hlbiBkb3dubG9hZC5cclxuICogKi9cclxuX193ZWJwYWNrX3B1YmxpY19wYXRoX18gPSB3aW5kb3cuamltdUNvbmZpZy5iYXNlVXJsXHJcbiIsIi8qKlxyXG4gKiBEb3duZ3JhZGllbnQgRGlyZWN0aW9uIHdpZGdldCDigJQgc2V0dGluZ3MgcGFuZWwuXHJcbiAqIE1hcCBzZWxlY3RvciwgdGhlIHRocmVlIHNhbXBsZSByYWRpaSwgYW5kIHRoZSB0cnVzdCBnYXRlcy5cclxuICovXHJcbmltcG9ydCB7IFJlYWN0IH0gZnJvbSAnamltdS1jb3JlJ1xyXG5pbXBvcnQgdHlwZSB7IEFsbFdpZGdldFNldHRpbmdQcm9wcyB9IGZyb20gJ2ppbXUtZm9yLWJ1aWxkZXInXHJcbmltcG9ydCB7IE1hcFdpZGdldFNlbGVjdG9yLCBTZXR0aW5nU2VjdGlvbiwgU2V0dGluZ1JvdyB9IGZyb20gJ2ppbXUtdWkvYWR2YW5jZWQvc2V0dGluZy1jb21wb25lbnRzJ1xyXG5pbXBvcnQgeyBOdW1lcmljSW5wdXQsIFNlbGVjdCwgT3B0aW9uLCBUZXh0SW5wdXQgfSBmcm9tICdqaW11LXVpJ1xyXG5pbXBvcnQgdHlwZSB7IElNQ29uZmlnIH0gZnJvbSAnLi4vY29uZmlnJ1xyXG5cclxuY29uc3QgU2V0dGluZyA9IChwcm9wczogQWxsV2lkZ2V0U2V0dGluZ1Byb3BzPElNQ29uZmlnPikgPT4ge1xyXG4gIGNvbnN0IHsgY29uZmlnLCBpZCwgb25TZXR0aW5nQ2hhbmdlIH0gPSBwcm9wc1xyXG4gIGNvbnN0IGNmZ1JlZiA9IFJlYWN0LnVzZVJlZihjb25maWcpXHJcbiAgY2ZnUmVmLmN1cnJlbnQgPSBjb25maWdcclxuXHJcbiAgY29uc3Qgc2V0ID0gKGtleTogc3RyaW5nLCB2YWx1ZTogYW55KSA9PiB7XHJcbiAgICBjb25zdCBuZXh0ID0gY2ZnUmVmLmN1cnJlbnQuc2V0KGtleSwgdmFsdWUpXHJcbiAgICBjZmdSZWYuY3VycmVudCA9IG5leHRcclxuICAgIG9uU2V0dGluZ0NoYW5nZSh7IGlkLCBjb25maWc6IG5leHQgfSlcclxuICB9XHJcblxyXG4gIGNvbnN0IHJhZGlpID0gKGNvbmZpZy5yYWRpaU0/LmFzTXV0YWJsZSA/IGNvbmZpZy5yYWRpaU0uYXNNdXRhYmxlKCkgOiBjb25maWcucmFkaWlNKSBhcyBudW1iZXJbXSB8fCBbNSwgMTUsIDUwXVxyXG4gIGNvbnN0IHNldFJhZGl1cyA9IChpOiBudW1iZXIsIHY6IG51bWJlcikgPT4ge1xyXG4gICAgY29uc3QgbmV4dCA9IHJhZGlpLnNsaWNlKClcclxuICAgIG5leHRbaV0gPSB2XHJcbiAgICAvLyBmaW5lc3QgZmlyc3Qg4oCUIGFuYWx5emUoKSBsZWFkcyB3aXRoIHRoZSBmaXJzdCB1c2FibGUgcmFkaXVzXHJcbiAgICBzZXQoJ3JhZGlpTScsIG5leHQuc2xpY2UoKS5zb3J0KChhLCBiKSA9PiBhIC0gYikpXHJcbiAgfVxyXG5cclxuICByZXR1cm4gKFxyXG4gICAgPGRpdiBjbGFzc05hbWU9XCJqaW11LXdpZGdldC1zZXR0aW5nXCIgc3R5bGU9e3sgZm9udFNpemU6IDEzIH19PlxyXG4gICAgICA8U2V0dGluZ1NlY3Rpb24gdGl0bGU9XCJNYXBcIj5cclxuICAgICAgICA8U2V0dGluZ1Jvdz5cclxuICAgICAgICAgIDxNYXBXaWRnZXRTZWxlY3RvclxyXG4gICAgICAgICAgICB1c2VNYXBXaWRnZXRJZHM9e3Byb3BzLnVzZU1hcFdpZGdldElkc31cclxuICAgICAgICAgICAgb25TZWxlY3Q9eyh1c2VNYXBXaWRnZXRJZHM6IHN0cmluZ1tdKSA9PiB7IG9uU2V0dGluZ0NoYW5nZSh7IGlkLCB1c2VNYXBXaWRnZXRJZHMgfSkgfX1cclxuICAgICAgICAgIC8+XHJcbiAgICAgICAgPC9TZXR0aW5nUm93PlxyXG4gICAgICA8L1NldHRpbmdTZWN0aW9uPlxyXG5cclxuICAgICAgPFNldHRpbmdTZWN0aW9uIHRpdGxlPVwiU2FtcGxlIHJhZGlpIChtKVwiPlxyXG4gICAgICAgIDxTZXR0aW5nUm93IGxhYmVsPVwiRmluZVwiPlxyXG4gICAgICAgICAgPE51bWVyaWNJbnB1dCBzaXplPVwic21cIiBtaW49ezF9IG1heD17NTAwfSB2YWx1ZT17cmFkaWlbMF19IG9uQ2hhbmdlPXsodjogbnVtYmVyKSA9PiB7IHNldFJhZGl1cygwLCB2KSB9fSAvPlxyXG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cclxuICAgICAgICA8U2V0dGluZ1JvdyBsYWJlbD1cIk1pZFwiPlxyXG4gICAgICAgICAgPE51bWVyaWNJbnB1dCBzaXplPVwic21cIiBtaW49ezF9IG1heD17NTAwfSB2YWx1ZT17cmFkaWlbMV19IG9uQ2hhbmdlPXsodjogbnVtYmVyKSA9PiB7IHNldFJhZGl1cygxLCB2KSB9fSAvPlxyXG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cclxuICAgICAgICA8U2V0dGluZ1JvdyBsYWJlbD1cIkNvYXJzZVwiPlxyXG4gICAgICAgICAgPE51bWVyaWNJbnB1dCBzaXplPVwic21cIiBtaW49ezF9IG1heD17MjAwMH0gdmFsdWU9e3JhZGlpWzJdfSBvbkNoYW5nZT17KHY6IG51bWJlcikgPT4geyBzZXRSYWRpdXMoMiwgdikgfX0gLz5cclxuICAgICAgICA8L1NldHRpbmdSb3c+XHJcbiAgICAgICAgPFNldHRpbmdSb3cgbGFiZWw9XCJTYW1wbGVzIHBlciByaW5nXCI+XHJcbiAgICAgICAgICA8TnVtZXJpY0lucHV0XHJcbiAgICAgICAgICAgIHNpemU9XCJzbVwiIG1pbj17Nn0gbWF4PXs2NH0gdmFsdWU9e2NvbmZpZy5zYW1wbGVzUGVyUmluZyA/PyAxNn1cclxuICAgICAgICAgICAgb25DaGFuZ2U9eyh2OiBudW1iZXIpID0+IHsgc2V0KCdzYW1wbGVzUGVyUmluZycsIHYpIH19XHJcbiAgICAgICAgICAvPlxyXG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cclxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGZvbnRTaXplOiAxMSwgY29sb3I6ICcjNjY2JywgcGFkZGluZzogJzJweCA0cHgnIH19PlxyXG4gICAgICAgICAgQSByaW5nIHdob3NlIGRpYW1ldGVyIHNwYW5zIHVuZGVyIDIgREVNIGNlbGxzIGlzIGRyb3BwZWQg4oCUIGl0IHJlLXJlYWRzXHJcbiAgICAgICAgICB0aGUgY2VsbHMgdGhlIG5leHQgcmluZyB1cCBhbHJlYWR5IGNvdmVycywgc28gaXQgd291bGQgaW5mbGF0ZSB0aGVcclxuICAgICAgICAgIGFncmVlbWVudCBiYWRnZSByYXRoZXIgdGhhbiBjb25maXJtIGl0LiAzREVQIGlzIDEgbSB3aGVyZSBsaWRhciBleGlzdHMsXHJcbiAgICAgICAgICB+MTAgbSBvdGhlcndpc2UuXHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgIDwvU2V0dGluZ1NlY3Rpb24+XHJcblxyXG4gICAgICA8U2V0dGluZ1NlY3Rpb24gdGl0bGU9XCJUcnVzdCBnYXRlc1wiPlxyXG4gICAgICAgIDxTZXR0aW5nUm93IGxhYmVsPVwiRmxhdCBiZWxvdyAoJSBncmFkZSlcIj5cclxuICAgICAgICAgIDxOdW1lcmljSW5wdXRcclxuICAgICAgICAgICAgc2l6ZT1cInNtXCIgbWluPXswfSBtYXg9ezIwfSBzdGVwPXswLjF9IHZhbHVlPXtjb25maWcuZmxhdFBjdCA/PyAxLjB9XHJcbiAgICAgICAgICAgIG9uQ2hhbmdlPXsodjogbnVtYmVyKSA9PiB7IHNldCgnZmxhdFBjdCcsIHYpIH19XHJcbiAgICAgICAgICAvPlxyXG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cclxuICAgICAgICA8U2V0dGluZ1JvdyBsYWJlbD1cIk5vaXNlIGZhY3RvclwiPlxyXG4gICAgICAgICAgPE51bWVyaWNJbnB1dFxyXG4gICAgICAgICAgICBzaXplPVwic21cIiBtaW49ezB9IG1heD17MTB9IHN0ZXA9ezAuNX0gdmFsdWU9e2NvbmZpZy5ub2lzZUZhY3RvciA/PyAzfVxyXG4gICAgICAgICAgICBvbkNoYW5nZT17KHY6IG51bWJlcikgPT4geyBzZXQoJ25vaXNlRmFjdG9yJywgdikgfX1cclxuICAgICAgICAgIC8+XHJcbiAgICAgICAgPC9TZXR0aW5nUm93PlxyXG4gICAgICAgIDxTZXR0aW5nUm93IGxhYmVsPVwiTWluIERFTSBjZWxscyBhY3Jvc3MgcmluZ1wiPlxyXG4gICAgICAgICAgPE51bWVyaWNJbnB1dFxyXG4gICAgICAgICAgICBzaXplPVwic21cIiBtaW49ezF9IG1heD17OH0gc3RlcD17MC41fSB2YWx1ZT17Y29uZmlnLm1pbkRlbVBpeGVsc0Fjcm9zcyA/PyAyfVxyXG4gICAgICAgICAgICBvbkNoYW5nZT17KHY6IG51bWJlcikgPT4geyBzZXQoJ21pbkRlbVBpeGVsc0Fjcm9zcycsIHYpIH19XHJcbiAgICAgICAgICAvPlxyXG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cclxuICAgICAgICA8U2V0dGluZ1JvdyBsYWJlbD1cIkRpdGNoIHNjYWxlIChtKVwiPlxyXG4gICAgICAgICAgPE51bWVyaWNJbnB1dFxyXG4gICAgICAgICAgICBzaXplPVwic21cIiBtaW49ezF9IG1heD17MTAwfSB2YWx1ZT17Y29uZmlnLmRpdGNoU2NhbGVNID8/IDEwfVxyXG4gICAgICAgICAgICBvbkNoYW5nZT17KHY6IG51bWJlcikgPT4geyBzZXQoJ2RpdGNoU2NhbGVNJywgdikgfX1cclxuICAgICAgICAgIC8+XHJcbiAgICAgICAgPC9TZXR0aW5nUm93PlxyXG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDExLCBjb2xvcjogJyM2NjYnLCBwYWRkaW5nOiAnMnB4IDRweCcgfX0+XHJcbiAgICAgICAgICBSaW5nIHJlbGllZiBtdXN0IGV4Y2VlZCA8aT5ub2lzZSBmYWN0b3I8L2k+IMOXIHRoZSBERU0mYXBvcztzIHZlcnRpY2FsIG5vaXNlXHJcbiAgICAgICAgICBiZWZvcmUgYSBkaXJlY3Rpb24gaXMgcmVwb3J0ZWQuIFRoaXMgaXMgd2hhdCBzdG9wcyBhIGhpZ2ggUsKyIGZpdCB0b1xyXG4gICAgICAgICAgMTAgY20gb2YgbGlkYXIgbm9pc2UgZnJvbSBkcmF3aW5nIGEgY29uZmlkZW50IGFycm93IG9uIGZsYXQgZ3JvdW5kLlxyXG4gICAgICAgICAgSWYgbm8gdXNhYmxlIHJhZGl1cyBpcyBhdCBvciBiZWxvdyA8aT5kaXRjaCBzY2FsZTwvaT4sIGEgQ09OU0lTVEVOVFxyXG4gICAgICAgICAgcmVzdWx0IGlzIHJlcG9ydGVkIGFzIGxhbmRmb3JtLW9ubHkg4oCUIHRoZSBkaXRjaCB3YXMgbmV2ZXIgc2FtcGxlZC5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgPC9TZXR0aW5nU2VjdGlvbj5cclxuXHJcbiAgICAgIDxTZXR0aW5nU2VjdGlvbiB0aXRsZT1cIkFncmVlbWVudCB0aHJlc2hvbGRzIChkZWcpXCI+XHJcbiAgICAgICAgPFNldHRpbmdSb3cgbGFiZWw9XCJDb25zaXN0ZW50IGJlbG93XCI+XHJcbiAgICAgICAgICA8TnVtZXJpY0lucHV0XHJcbiAgICAgICAgICAgIHNpemU9XCJzbVwiIG1pbj17MX0gbWF4PXsxODB9IHZhbHVlPXtjb25maWcuY29uc2lzdGVudERlZyA/PyAxNX1cclxuICAgICAgICAgICAgb25DaGFuZ2U9eyh2OiBudW1iZXIpID0+IHsgc2V0KCdjb25zaXN0ZW50RGVnJywgdikgfX1cclxuICAgICAgICAgIC8+XHJcbiAgICAgICAgPC9TZXR0aW5nUm93PlxyXG4gICAgICAgIDxTZXR0aW5nUm93IGxhYmVsPVwiRGl2ZXJnZW50IGFib3ZlXCI+XHJcbiAgICAgICAgICA8TnVtZXJpY0lucHV0XHJcbiAgICAgICAgICAgIHNpemU9XCJzbVwiIG1pbj17MX0gbWF4PXsxODB9IHZhbHVlPXtjb25maWcuc2NhbGVEZXBlbmRlbnREZWcgPz8gNDV9XHJcbiAgICAgICAgICAgIG9uQ2hhbmdlPXsodjogbnVtYmVyKSA9PiB7IHNldCgnc2NhbGVEZXBlbmRlbnREZWcnLCB2KSB9fVxyXG4gICAgICAgICAgLz5cclxuICAgICAgICA8L1NldHRpbmdSb3c+XHJcbiAgICAgIDwvU2V0dGluZ1NlY3Rpb24+XHJcblxyXG4gICAgICA8U2V0dGluZ1NlY3Rpb24gdGl0bGU9XCJEaXNwbGF5XCI+XHJcbiAgICAgICAgPFNldHRpbmdSb3cgbGFiZWw9XCJBcnJvdyBsZW5ndGggKHB4KVwiPlxyXG4gICAgICAgICAgPE51bWVyaWNJbnB1dFxyXG4gICAgICAgICAgICBzaXplPVwic21cIiBtaW49ezIwfSBtYXg9ezQwMH0gdmFsdWU9e2NvbmZpZy5hcnJvd0xlbmd0aFB4ID8/IDc4fVxyXG4gICAgICAgICAgICBvbkNoYW5nZT17KHY6IG51bWJlcikgPT4geyBzZXQoJ2Fycm93TGVuZ3RoUHgnLCB2KSB9fVxyXG4gICAgICAgICAgLz5cclxuICAgICAgICA8L1NldHRpbmdSb3c+XHJcbiAgICAgICAgPFNldHRpbmdSb3cgbGFiZWw9XCJVbml0c1wiPlxyXG4gICAgICAgICAgPFNlbGVjdFxyXG4gICAgICAgICAgICBzaXplPVwic21cIiB2YWx1ZT17Y29uZmlnLnVuaXRzID8/ICdpbXBlcmlhbCd9XHJcbiAgICAgICAgICAgIG9uQ2hhbmdlPXsoZTogYW55KSA9PiB7IHNldCgndW5pdHMnLCBlLnRhcmdldC52YWx1ZSkgfX1cclxuICAgICAgICAgID5cclxuICAgICAgICAgICAgPE9wdGlvbiB2YWx1ZT1cImltcGVyaWFsXCI+ZnQgLyAlIGdyYWRlPC9PcHRpb24+XHJcbiAgICAgICAgICAgIDxPcHRpb24gdmFsdWU9XCJtZXRyaWNcIj5tZXRyaWM8L09wdGlvbj5cclxuICAgICAgICAgIDwvU2VsZWN0PlxyXG4gICAgICAgIDwvU2V0dGluZ1Jvdz5cclxuICAgICAgPC9TZXR0aW5nU2VjdGlvbj5cclxuXHJcbiAgICAgIDxTZXR0aW5nU2VjdGlvbiB0aXRsZT1cIkVsZXZhdGlvbiBzZXJ2aWNlXCI+XHJcbiAgICAgICAgPFNldHRpbmdSb3c+XHJcbiAgICAgICAgICA8VGV4dElucHV0XHJcbiAgICAgICAgICAgIHNpemU9XCJzbVwiIHN0eWxlPXt7IHdpZHRoOiAnMTAwJScgfX1cclxuICAgICAgICAgICAgcGxhY2Vob2xkZXI9XCJVU0dTIDNERVAgKGRlZmF1bHQpXCJcclxuICAgICAgICAgICAgZGVmYXVsdFZhbHVlPXtjb25maWcuZWxldmF0aW9uU2VydmljZVVybCA/PyAnJ31cclxuICAgICAgICAgICAgb25BY2NlcHRWYWx1ZT17KHY6IHN0cmluZykgPT4geyBzZXQoJ2VsZXZhdGlvblNlcnZpY2VVcmwnLCB2IHx8IHVuZGVmaW5lZCkgfX1cclxuICAgICAgICAgIC8+XHJcbiAgICAgICAgPC9TZXR0aW5nUm93PlxyXG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6IDExLCBjb2xvcjogJyM2NjYnLCBwYWRkaW5nOiAnMnB4IDRweCcgfX0+XHJcbiAgICAgICAgICBMZWF2ZSBibGFuayBmb3IgVVNHUyAzREVQIOKAlCBwdWJsaWMsIG5vIHRva2VuLCBubyBjcmVkaXRzLCBhbmQgaXQgY292ZXJzXHJcbiAgICAgICAgICBhbGwgb2YgTm9ydGggQW1lcmljYSBpbmNsdWRpbmcgQkMgYW5kIEFsYmVydGEgYXQgMzAgbS5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgPC9TZXR0aW5nU2VjdGlvbj5cclxuICAgIDwvZGl2PlxyXG4gIClcclxufVxyXG5cclxuZXhwb3J0IGRlZmF1bHQgU2V0dGluZ1xyXG5cbiBleHBvcnQgZnVuY3Rpb24gX19zZXRfd2VicGFja19wdWJsaWNfcGF0aF9fKHVybCkgeyBfX3dlYnBhY2tfcHVibGljX3BhdGhfXyA9IHVybCB9Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9