import e from "./code-viewer.es.js";
/* empty css                */
import { jsx as t } from "react/jsx-runtime";
//#region src/lib/components/highlight-code/code-viewer-light.tsx
var n = (n) => {
	let { code: r, copyValue: i, lang: a, autodetect: o, ignoreIllegals: s, copyable: c, style: l, height: u = "auto", xScrollable: d = !1, showHeader: f = !0 } = n || {};
	return /* @__PURE__ */ t(e, {
		style: l,
		height: u,
		code: r,
		copyValue: i || "",
		lang: a,
		theme: "light",
		autodetect: o,
		ignoreIllegals: s,
		copyable: c,
		xScrollable: d,
		showHeader: f
	});
};
//#endregion
export { n as default };
