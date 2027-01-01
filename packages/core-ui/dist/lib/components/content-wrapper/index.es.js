import e from "./style.module.es.js";
import "react";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
//#region src/lib/components/content-wrapper/index.tsx
var r = ({ children: r, title: i = !1, titleStyle: a, contentStyle: o }) => /* @__PURE__ */ n("div", {
	className: e["content-wrapper"],
	children: [i && /* @__PURE__ */ t("div", {
		className: e.title,
		style: { ...a },
		children: i
	}), /* @__PURE__ */ t("div", {
		className: e.content,
		style: { ...o },
		children: r
	})]
});
//#endregion
export { r as default };
