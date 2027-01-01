import e from "../../../hooks/useIntl.es.js";
import t from "../../icon-font/index.es.js";
import n from "lodash";
import { useMemo as r } from "react";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
import { Button as o, Checkbox as s } from "antd";
import c from "classnames";
import l from "styled-components";
//#region src/lib/components/table/components/row-prefix.tsx
var u = l.div`
  width: 30px;
  margin-right: 5px;
  &.disable-expand {
    .ant-btn {
      display: none;
    }
  }
`, d = (l) => {
	let { expandable: d, enableSelection: f, showRowNumber: p, rowNumber: m, rowNumberWidth: h, expanded: g, checked: _, disableExpand: v, prefixWidth: y, handleRowExpand: b, handleSelectChange: x } = l, S = e().formatMessage({ id: g ? "common.button.collapse" : "common.button.expand" }), C = r(() => g, [g]), w = !!(d || f);
	if (!w && !p) return null;
	let T = {
		width: y,
		boxSizing: "border-box",
		flex: "0 0 auto"
	};
	return /* @__PURE__ */ a("div", {
		className: c("row-prefix-wrapper", { "row-prefix-only-row-number": !w && p }),
		style: T,
		children: [
			d && /* @__PURE__ */ i(u, {
				className: c({ "disable-expand": v }),
				children: n.isBoolean(d) ? /* @__PURE__ */ i(o, {
					type: "text",
					size: "small",
					onClick: b,
					disabled: v,
					"aria-label": S,
					children: /* @__PURE__ */ i(t, {
						type: "icon-down",
						rotate: C ? 0 : -90,
						style: { fontSize: "12px" }
					})
				}) : d
			}),
			f && /* @__PURE__ */ i("span", {
				className: "seal-table-prefix-checkbox",
				children: /* @__PURE__ */ i(s, {
					onChange: x,
					checked: _
				})
			}),
			p && /* @__PURE__ */ i("div", {
				className: "seal-table-row-number-cell",
				style: { width: h },
				children: m
			})
		]
	});
};
//#endregion
export { d as default };
