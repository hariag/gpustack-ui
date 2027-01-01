import e from "../../../hooks/useIntl.es.js";
import t from "../../auto-tooltip/index.es.js";
import n from "../../icon-font/index.es.js";
import { formatTableMessage as r } from "../preferences.es.js";
import i from "lodash";
import "react";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
import { Button as s, Checkbox as c } from "antd";
import l from "classnames";
//#region src/lib/components/table/components/header-prefix.tsx
var u = (u) => {
	let { hasColumns: d, expandable: f, enableSelection: p, showRowNumber: m, rowNumberWidth: h, onSelectAll: g, onExpandAll: _, indeterminate: v, selectAll: y, expandAll: b, disabled: x, prefixWidth: S } = u, C = e(), w = !!(f || p);
	if (!d || !w && !m) return null;
	let T = {
		width: S,
		boxSizing: "border-box",
		flex: "0 0 auto"
	}, E = () => {
		_?.(!b);
	}, D = r(C, "common.table.rowNumber", "No.");
	return /* @__PURE__ */ o("div", {
		className: l("header-row-prefix-wrapper", {
			"flex-center": !!f,
			"header-row-prefix-only-row-number": !w && m
		}),
		style: T,
		children: [
			f && /* @__PURE__ */ a("span", {
				style: { marginRight: 5 },
				children: i.isBoolean(f) ? /* @__PURE__ */ a(s, {
					type: "text",
					size: "small",
					onClick: E,
					style: { paddingInline: 6 },
					"aria-label": C.formatMessage({ id: b ? "common.button.collapse" : "common.button.expand" }),
					children: b ? /* @__PURE__ */ a(n, {
						type: "icon-collapse_all",
						className: "font-size-16"
					}) : /* @__PURE__ */ a(n, {
						type: "icon-uncollapse_all",
						className: "font-size-16"
					})
				}) : f
			}),
			p && /* @__PURE__ */ a("span", {
				className: "seal-table-prefix-checkbox",
				children: /* @__PURE__ */ a(c, {
					onChange: g,
					indeterminate: v,
					checked: y,
					disabled: x
				})
			}),
			m && /* @__PURE__ */ a("div", {
				className: "table-header seal-table-row-number-header",
				style: { width: h },
				children: /* @__PURE__ */ a(t, {
					ghost: !0,
					children: /* @__PURE__ */ a("span", {
						className: "table-header-cell",
						children: D
					})
				})
			})
		]
	});
};
//#endregion
export { u as default };
