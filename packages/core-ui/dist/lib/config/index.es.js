import { __exportAll as e } from "../../_virtual/_rolldown/runtime.es.js";
//#region src/lib/config/index.ts
var t = /* @__PURE__ */ e({
	StatusColorMap: () => i,
	StatusMaps: () => a,
	WatchEventType: () => r,
	breakpoints: () => n
}), n = {
	xs: 0,
	sm: 576,
	md: 768,
	lg: 992,
	xl: 1200,
	xxl: 1600,
	xxxl: 1920
}, r = {
	CREATE: 1,
	UPDATE: 2,
	DELETE: 3
}, i = {
	error: {
		text: "var(--color-status-error-text)",
		bg: "var(--color-status-error-bg)",
		dot: "var(--color-status-error-dot)",
		outline: "var(--color-status-error-outline)",
		outlineBorder: "var(--color-status-error-outline-border)"
	},
	warning: {
		text: "var(--color-status-warning-text)",
		bg: "var(--color-status-warning-bg)",
		dot: "var(--color-status-warning-dot)",
		outline: "var(--color-status-warning-outline)",
		outlineBorder: "var(--color-status-warning-outline-border)"
	},
	transitioning: {
		text: "var(--color-status-transitioning-text)",
		bg: "var(--color-status-transitioning-bg)",
		dot: "var(--color-status-transitioning-dot)",
		outline: "var(--color-status-transitioning-outline)",
		outlineBorder: "var(--color-status-transitioning-outline-border)"
	},
	success: {
		text: "var(--color-status-success-text)",
		bg: "var(--color-status-success-bg)",
		dot: "var(--color-status-success-dot)",
		outline: "var(--color-status-success-outline)",
		outlineBorder: "var(--color-status-success-outline-border)"
	},
	inactive: {
		text: "var(--color-status-inactive-text)",
		border: "var(--color-status-inactive-border)",
		bg: "var(--color-status-inactive-bg)"
	}
}, a = {
	error: "error",
	warning: "warning",
	transitioning: "transitioning",
	success: "success",
	inactive: "inactive"
};
//#endregion
export { i as StatusColorMap, r as WatchEventType, n as breakpoints, t as config_exports };
