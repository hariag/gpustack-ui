import e from "./code-viewer.es.js";
/* empty css               */
import { jsx as t } from "react/jsx-runtime";
//#region src/lib/components/highlight-code/code-viewer-dark.tsx
var n = (n) => {
	let { code: r, copyValue: i, lang: a, autodetect: o, ignoreIllegals: s, copyable: c, height: l = "auto", xScrollable: u = !1, showHeader: d = !0 } = n || {};
	return /* @__PURE__ */ t(e, {
		style: n.style,
		height: l,
		code: r,
		copyValue: i,
		lang: a,
		theme: "dark",
		autodetect: o,
		ignoreIllegals: s,
		copyable: c,
		xScrollable: u,
		showHeader: d
	});
};
//#endregion
export { n as default };
