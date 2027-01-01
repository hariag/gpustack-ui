import e from "../../../hooks/useIntl.es.js";
import t from "../../auto-tooltip/index.es.js";
import { formatTableMessage as n } from "../preferences.es.js";
/* empty css                  */
import "react";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
import { CaretDownOutlined as a, CaretUpOutlined as o } from "@ant-design/icons";
import s from "classnames";
//#region src/lib/components/table/components/table-header.tsx
var c = (c) => {
	let { title: l, style: u, align: d, firstCell: f, lastCell: p, sortOrder: m, defaultSortOrder: h, onSort: g, sorterList: _, sorter: v = !1, dataIndex: y, resizable: b = !1, resizing: x = !1, hasColumnSettings: S = !1, onResizeStart: C, onResizeReset: w } = c, T = e(), E = (e) => {
		switch (e) {
			case null: return "ascend";
			case "ascend": return "descend";
			case "descend": return null;
		}
	}, D = ((e, t, n, r) => e ? Array.isArray(e) ? e.find((e) => e.columnKey === t || e.field === t)?.order || null : e.columnKey === t || e.field === t ? e.order : null : n || r || null)(_, y, m, h), O = () => {
		let e = E(D);
		g?.({
			columnKey: y,
			field: y,
			order: e
		}, v);
	}, k = n(T, "common.table.resizeColumn", "Resize column");
	return /* @__PURE__ */ i("div", {
		style: u,
		className: s("table-header", {
			"table-header-left": d === "left",
			"table-header-center": d === "center",
			"table-header-right": d === "right",
			"table-header-first": f,
			"table-header-last": p,
			"table-header-has-settings": p && S,
			"table-header-sorter": v,
			"table-header-resizable": b,
			"table-header-resizing": x
		}),
		children: [v ? /* @__PURE__ */ i("span", {
			className: "sorter-header",
			onClick: O,
			children: [/* @__PURE__ */ r(t, {
				ghost: !0,
				children: /* @__PURE__ */ r("span", {
					className: "table-header-cell",
					children: l
				})
			}), /* @__PURE__ */ i("span", {
				className: "sorter",
				children: [/* @__PURE__ */ r(o, { className: s("sorter-up", { "sorter-active": D === "ascend" }) }), /* @__PURE__ */ r(a, { className: s("sorter-down", { "sorter-active": D === "descend" }) })]
			})]
		}) : /* @__PURE__ */ r(t, {
			ghost: !0,
			children: /* @__PURE__ */ r("span", {
				className: "table-header-cell",
				children: l
			})
		}), b && /* @__PURE__ */ r("div", {
			role: "separator",
			"aria-orientation": "vertical",
			"aria-label": k,
			className: s("seal-table-resize-handle", { "seal-table-resize-handle-active": x }),
			onPointerDown: (e) => C?.(y, e),
			onDoubleClick: (e) => {
				e.stopPropagation(), w?.(y);
			},
			onClick: (e) => e.stopPropagation()
		})]
	});
};
//#endregion
export { c as default };
