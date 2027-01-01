import e from "./index.module.es.js";
import "react";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
import r from "classnames";
//#region src/lib/components/section-header/index.tsx
var i = ({ icon: i, title: a, description: o, extra: s, className: c, ...l }) => /* @__PURE__ */ n("div", {
	className: r(e["section-header"], c),
	...l,
	children: [i && /* @__PURE__ */ t("div", {
		className: e.icon,
		children: i
	}), /* @__PURE__ */ n("div", {
		className: e.body,
		children: [/* @__PURE__ */ t("h3", {
			className: e.title,
			children: a
		}), (o || s) && /* @__PURE__ */ n("div", {
			className: e.description,
			children: [o, s]
		})]
	})]
});
//#endregion
export { i as default };
