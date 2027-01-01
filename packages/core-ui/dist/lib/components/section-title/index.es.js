import e from "./index.module.es.js";
import "react";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
import r from "classnames";
//#region src/lib/components/section-title/index.tsx
var i = ({ children: i, extra: a, className: o, ...s }) => /* @__PURE__ */ n("div", {
	className: r(e["section-title"], o),
	...s,
	children: [/* @__PURE__ */ t("span", { children: i }), a && /* @__PURE__ */ t("span", {
		className: e.extra,
		children: a
	})]
});
//#endregion
export { i as default };
