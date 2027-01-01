import e from "../../hooks/useIntl.es.js";
import t from "../form/auto-complete.es.js";
import { useLabelSelectorContext as n } from "./context.es.js";
/* empty css                     */
import r from "lodash";
import { useMemo as i, useState as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { Button as c, Tooltip as l } from "antd";
import { MinusOutlined as u } from "@ant-design/icons";
//#region src/lib/components/label-selector/autocomplete-item.tsx
var d = ({ labels: d, label: f, labelList: p, seperator: m, keyAddon: h, valueAddon: g, disabled: _, onChange: v, onDelete: y, onBlur: b }) => {
	let x = e(), [S, C] = a(!1), { options: w, placeholder: T = [] } = n(), E = w?.filter((e) => !r.has(d, e.value) || e.value === f.key), D = i(() => w?.find((e) => e.value === f.key)?.children || [], [f.key, w]), O = (e) => {
		v?.({
			key: f.key,
			value: e
		});
	}, k = (e) => {
		v?.({
			key: e,
			value: f.value
		});
	}, A = (e, t) => {
		let n = e.target.value;
		r.filter(p, (e) => n && n === e.key).length > 1 ? (C(!0), v?.({
			key: "",
			value: f.value
		}), setTimeout(() => {
			C(!1);
		}, 1e3)) : C(!1), b?.(e, t);
	};
	return /* @__PURE__ */ s("div", {
		className: "label-item",
		children: [
			/* @__PURE__ */ o("div", {
				className: "label-key",
				children: h ?? /* @__PURE__ */ o(l, {
					open: S,
					title: x.formatMessage({ id: "resources.table.key.tips" }),
					children: /* @__PURE__ */ o(t, {
						options: E,
						disabled: _,
						checkStatus: "success",
						label: T?.[0] || x.formatMessage({ id: "common.input.key" }),
						value: f.key,
						onChange: k,
						onBlur: (e) => A(e, "key")
					})
				})
			}),
			m && /* @__PURE__ */ o("span", {
				className: "seprator",
				children: m
			}),
			/* @__PURE__ */ o("div", {
				className: "label-value",
				children: g ?? /* @__PURE__ */ o(t, {
					options: D,
					disabled: _,
					checkStatus: f.value ? "success" : "",
					label: T?.[1] || x.formatMessage({ id: "common.input.value" }),
					value: f.value,
					onChange: O,
					onBlur: (e) => b?.(e, "value")
				})
			}),
			!_ && /* @__PURE__ */ o(c, {
				size: "small",
				className: "btn",
				type: "default",
				shape: "circle",
				onClick: y,
				"aria-label": x.formatMessage({ id: "common.button.delete" }),
				children: /* @__PURE__ */ o(u, {})
			})
		]
	});
};
//#endregion
export { d as default };
