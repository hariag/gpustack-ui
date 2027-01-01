import e from "../../hooks/useIntl.es.js";
import t from "../form/input.es.js";
/* empty css                     */
import n from "lodash";
import { useState as r } from "react";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
import { Button as o, Tooltip as s } from "antd";
import { MinusOutlined as c } from "@ant-design/icons";
//#region src/lib/components/label-selector/label-item.tsx
var l = ({ label: l, labelList: u, seperator: d, keyAddon: f, valueAddon: p, disabled: m, onChange: h, onDelete: g, onPaste: _, onBlur: v }) => {
	let y = e(), [b, x] = r(!1), S = (e) => {
		let t = e.target.value;
		h?.({
			key: l.key,
			value: t
		});
	}, C = (e) => {
		let t = e.target.value;
		h?.({
			key: t,
			value: l.value
		});
	}, w = (e, t) => {
		let r = e.target.value;
		n.filter(u, (e) => r && r === e.key).length > 1 ? (x(!0), h?.({
			key: "",
			value: l.value
		}), setTimeout(() => {
			x(!1);
		}, 1e3)) : x(!1), v?.(e, t);
	};
	return /* @__PURE__ */ a("div", {
		className: "label-item",
		children: [
			/* @__PURE__ */ i("div", {
				className: "label-key",
				children: f ?? /* @__PURE__ */ i(s, {
					open: b,
					title: y.formatMessage({ id: "resources.table.key.tips" }),
					children: /* @__PURE__ */ i("span", { children: /* @__PURE__ */ i(t.Input, {
						disabled: m,
						checkStatus: "success",
						label: y.formatMessage({ id: "common.input.key" }),
						value: l.key,
						onChange: C,
						onBlur: (e) => w(e, "key"),
						onPaste: _
					}) })
				})
			}),
			d && /* @__PURE__ */ i("span", {
				className: "seprator",
				children: d
			}),
			/* @__PURE__ */ i("div", {
				className: "label-value",
				children: p ?? /* @__PURE__ */ i(t.Input, {
					trim: !1,
					disabled: m,
					checkStatus: l.value ? "success" : "",
					label: y.formatMessage({ id: "common.input.value" }),
					value: l.value,
					onChange: S,
					onBlur: (e) => v?.(e, "value")
				})
			}),
			!m && /* @__PURE__ */ i(o, {
				size: "small",
				className: "btn",
				type: "default",
				shape: "circle",
				onClick: g,
				"aria-label": y.formatMessage({ id: "common.button.delete" }),
				children: /* @__PURE__ */ i(c, {})
			})
		]
	});
};
//#endregion
export { l as default };
