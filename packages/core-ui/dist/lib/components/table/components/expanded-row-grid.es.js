import e from "./row-children.es.js";
import "react";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
//#region src/lib/components/table/components/expanded-row-grid.tsx
var r = 16, i = (e = 1, t) => ({
	gridColumn: `span ${e}`,
	minWidth: 0,
	display: "flex",
	alignItems: "center",
	paddingInline: "var(--ant-table-cell-padding-inline)",
	...t
}), a = ({ span: e = 1, style: n, children: r, ...a }) => /* @__PURE__ */ t("div", {
	...a,
	style: i(e, n),
	children: r
}), o = (({ gridTemplate: i, prefixWidth: a = 0, independentGrid: o = !1, style: s, className: c, children: l }) => /* @__PURE__ */ t("div", {
	style: { marginInline: -r },
	children: /* @__PURE__ */ t(e, { children: /* @__PURE__ */ n("div", {
		className: c,
		style: {
			width: "100%",
			height: "100%",
			display: "grid",
			gridTemplateColumns: i ? o ? `${a}px ${i}` : `${a}px var(--seal-table-grid-template, ${i})` : `${a}px`,
			gridAutoFlow: "row",
			alignItems: "center",
			...s
		},
		children: [/* @__PURE__ */ t("span", {
			className: a > 0 ? "seal-table-expanded-prefix-spacer" : void 0,
			style: { gridColumn: "span 1" }
		}), l]
	}) })
}));
o.Cell = a;
//#endregion
export { i as cellStyle, o as default };
