/* empty css                                                                                                                */
import e from "./header.es.js";
/* empty css         */
import t from "./row.es.js";
import "react";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
import i from "classnames";
//#region src/lib/components/simple-table/index.tsx
var a = (a) => {
	let { columns: o, dataSource: s, rowKey: c, theme: l, bordered: u = !0 } = a;
	return /* @__PURE__ */ n("div", { children: /* @__PURE__ */ r("table", {
		className: i("simple-table", l, { "simple-table-bordered": u }),
		children: [/* @__PURE__ */ n("thead", { children: /* @__PURE__ */ n(e, { columns: o }) }), /* @__PURE__ */ n("tbody", { children: s.map((e, r) => /* @__PURE__ */ n(t, {
			row: e,
			rowIndex: r,
			columns: o,
			dataList: s
		}, e[c])) })]
	}) });
};
//#endregion
export { a as default };
