import e from "../../../hooks/useIntl.es.js";
import t from "../../auto-tooltip/index.es.js";
import n from "../row-context.es.js";
import r from "lodash";
import i, { useContext as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { Button as c, Input as l, InputNumber as u, Tooltip as d } from "antd";
import { CheckOutlined as f, FormOutlined as p, UndoOutlined as m } from "@ant-design/icons";
import h from "styled-components";
//#region src/lib/components/table/components/cell-content.tsx
var g = h.div`
  flex: 1 1 auto;
  min-width: 0;
  max-width: 100%;
  display: flex;
  align-items: center;
  justify-content: inherit;
`, _ = (t) => {
	let n = e(), { isEditing: i, editable: a, handleSubmit: l, handleUndo: u, handleEdit: h } = t;
	return a ? i ? /* @__PURE__ */ s("span", {
		className: "flex-column",
		children: [/* @__PURE__ */ o(d, {
			title: n.formatMessage({ id: "common.button.confirm" }),
			children: /* @__PURE__ */ o(c, {
				type: "text",
				size: "small",
				className: "m-l-10",
				onClick: l,
				"aria-label": n.formatMessage({ id: "common.button.confirm" }),
				children: /* @__PURE__ */ o(f, {})
			})
		}, "confirm"), /* @__PURE__ */ o(d, {
			title: n.formatMessage({ id: "common.button.cancel" }),
			children: /* @__PURE__ */ o(c, {
				type: "text",
				size: "small",
				className: "m-l-10",
				onClick: u,
				"aria-label": n.formatMessage({ id: "common.button.undo" }),
				children: /* @__PURE__ */ o(m, {})
			})
		}, "undo")]
	}) : /* @__PURE__ */ o("span", {
		className: "flex-column",
		children: /* @__PURE__ */ o(d, {
			title: r.isBoolean(a) ? n.formatMessage({ id: "common.button.edit" }) : /* @__PURE__ */ o("span", { children: a.title || "" }),
			children: /* @__PURE__ */ o(c, {
				type: "text",
				size: "small",
				className: "m-l-10",
				onClick: h,
				"aria-label": n.formatMessage({ id: "common.button.edit" }),
				children: a?.icon || /* @__PURE__ */ o(p, {})
			})
		}, "edit")
	}) : null;
}, v = (e) => {
	let { editable: n, current: r, isEditing: i, row: a, render: s, onChange: c } = e;
	return i && n ? typeof n == "object" && n?.valueType === "number" ? /* @__PURE__ */ o(u, {
		style: { width: "80px" },
		min: 0,
		value: r,
		onChange: c
	}) : /* @__PURE__ */ o(l, {
		value: r,
		onChange: (e) => c(e.target.value)
	}) : s ? s(r, a) : typeof r == "string" || typeof r == "number" ? /* @__PURE__ */ o(t, {
		ghost: !0,
		minWidth: 20,
		children: /* @__PURE__ */ o("span", { children: r })
	}) : r;
}, y = (e) => {
	let { row: t, onCell: r } = a(n), { dataIndex: c, render: l, editable: u } = e, [d, f] = i.useState(!1), [p, m] = i.useState(null);
	return /* @__PURE__ */ s(g, { children: [/* @__PURE__ */ o(v, {
		onChange: (e) => {
			m(e);
		},
		isEditing: d,
		editable: u,
		current: d ? p : t[c],
		row: t,
		render: l
	}), /* @__PURE__ */ o(_, {
		editable: u,
		isEditing: d,
		handleEdit: () => {
			m(t[c]), f(!0);
		},
		handleSubmit: async () => {
			await r?.({
				...t,
				[c]: p
			}, {
				dataIndex: c,
				newValue: p,
				oldValue: t[c]
			}), f(!1);
		},
		handleUndo: () => {
			f(!1);
		}
	})] });
};
//#endregion
export { y as default };
