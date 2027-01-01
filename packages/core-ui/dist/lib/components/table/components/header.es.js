import e from "./table-header.es.js";
import "react";
import { jsx as t } from "react/jsx-runtime";
//#region src/lib/components/table/components/header.tsx
var n = (n) => {
	let { onSort: r, sortDirections: i, sorterList: a, showSorterTooltip: o, gridTemplate: s, resizable: c, resizingColumn: l, hasColumnSettings: u, onResizeStart: d, onResizeReset: f } = n;
	return /* @__PURE__ */ t("div", {
		className: "row",
		style: { gridTemplateColumns: s ? `var(--seal-table-grid-template, ${s})` : void 0 },
		children: n.columns?.map((s, p) => {
			let { title: m, dataIndex: h, align: g, width: _, headerStyle: v, sortOrder: y, sorter: b, defaultSortOrder: x, resizable: S } = s, C = !!(c && S !== !1);
			return /* @__PURE__ */ t(e, {
				onSort: r,
				showSorterTooltip: o,
				sorter: b,
				sorterList: a,
				dataIndex: h,
				sortOrder: y,
				sortDirections: i,
				width: _,
				defaultSortOrder: x,
				title: m,
				style: v,
				firstCell: p === 0,
				align: g,
				lastCell: p === n.columns.length - 1,
				resizable: C,
				resizing: l === h,
				hasColumnSettings: u,
				onResizeStart: d,
				onResizeReset: f
			}, h || p);
		})
	});
};
//#endregion
export { n as default };
