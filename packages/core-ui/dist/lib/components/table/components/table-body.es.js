import { computeRowNumber as e } from "../preferences.es.js";
import t from "./table-row.es.js";
import "react";
import { jsx as n } from "react/jsx-runtime";
import { Empty as r } from "antd";
//#region src/lib/components/table/components/table-body.tsx
var i = ({ dataSource: i, rowKey: a, rowSelection: o, expandable: s, expandedRowKeys: c, onExpand: l, childParentKey: u, pollingChildren: d, watchChildren: f, renderChildren: p, loadChildren: m, loadChildrenAPI: h, columns: g, visibleColumnKeys: _, gridTemplate: v, prefixWidth: y, showRowNumber: b, rowNumberWidth: x, pagination: S, onCell: C, empty: w, emptyMinHeight: T }) => i.length ? /* @__PURE__ */ n("div", {
	className: "seal-table-content",
	children: i.map((r, i) => /* @__PURE__ */ n(t, {
		record: r,
		rowIndex: i,
		columns: g,
		visibleColumnKeys: _,
		gridTemplate: v,
		prefixWidth: y,
		showRowNumber: b,
		rowNumber: b ? e(i, S) : void 0,
		rowNumberWidth: x,
		rowSelection: o,
		expandable: s,
		rowKey: a,
		childParentKey: u,
		pollingChildren: d,
		watchChildren: f,
		renderChildren: p,
		loadChildren: m,
		loadChildrenAPI: h,
		onCell: C,
		onExpand: l,
		expandedRowKeys: c
	}, r[a]))
}) : /* @__PURE__ */ n("div", {
	className: "empty-wrapper",
	style: T ? { minHeight: T } : void 0,
	children: w || /* @__PURE__ */ n(r, { image: r.PRESENTED_IMAGE_SIMPLE })
});
//#endregion
export { i as default };
