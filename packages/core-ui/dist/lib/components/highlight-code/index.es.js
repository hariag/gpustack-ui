import e from "./code-viewer-dark.es.js";
import t from "./code-viewer-light.es.js";
/* empty css                */
import n from "react";
import { jsx as r } from "react/jsx-runtime";
//#region src/lib/components/highlight-code/index.tsx
var i = (i) => {
	let { style: a, code: o, copyValue: s, lang: c = "bash", copyable: l = !0, theme: u, height: d = "auto", xScrollable: f = !1, showHeader: p = !0 } = i;
	return /* @__PURE__ */ r("div", {
		className: "high-light-wrapper hj-wrapper",
		children: n.useMemo(() => u === "realDark" || u === "dark" ? "dark" : "light", [u]) === "dark" ? /* @__PURE__ */ r(e, {
			lang: c,
			code: o,
			copyValue: s,
			copyable: l,
			height: d,
			xScrollable: f,
			style: a,
			showHeader: p
		}) : /* @__PURE__ */ r(t, {
			style: a,
			lang: c,
			code: o,
			copyValue: s,
			copyable: l,
			height: d,
			xScrollable: f,
			showHeader: p
		})
	});
};
//#endregion
export { i as default };
