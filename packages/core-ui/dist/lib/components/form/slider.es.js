import e from "./components/label-info2.es.js";
import t from "./wrapper/index.es.js";
import { INPUT_WIDTH as n } from "../../constants/index.es.js";
import r from "./wrapper/slider.es.js";
import "react";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
import { Form as o, InputNumber as s, Slider as c } from "antd";
//#region src/lib/components/form/slider.tsx
var l = (l) => {
	let { label: u, value: d, required: f, description: p, isInFormItems: m = !0, max: h, min: g, step: _, defaultValue: v, checkStatus: y, inputnumber: b = !1, labelWidth: x, tooltip: S = { open: !1 }, ...C } = l, w = "", T = o?.Item?.useStatus?.();
	w = (m ? T?.status : "") || "";
	let E = (e) => {
		l.onChange?.(e);
	};
	return /* @__PURE__ */ i(r, {
		className: "slider-wrapper",
		children: /* @__PURE__ */ i(t, {
			required: f,
			status: y || w,
			label: /* @__PURE__ */ a("span", {
				className: "slider-label",
				style: { width: x || n.mini },
				children: [/* @__PURE__ */ i(e, {
					label: u,
					description: p
				}), b ? /* @__PURE__ */ i(s, {
					className: "label-val",
					variant: "outlined",
					size: "small",
					value: d,
					controls: !1,
					onChange: (e) => {
						let t = e || 0;
						l.onChange?.(t);
					},
					styles: { input: { paddingInline: 0 } }
				}) : /* @__PURE__ */ i("span", {
					className: "val",
					children: d
				})]
			}),
			isFocus: !0,
			variant: "borderless",
			children: /* @__PURE__ */ i(c, {
				...C,
				defaultValue: v,
				max: h,
				min: g,
				step: _,
				style: {
					marginBottom: 0,
					marginTop: 16,
					marginInline: 0
				},
				tooltip: S,
				value: d,
				styles: {
					rail: { borderRadius: 3 },
					track: { borderRadius: 3 },
					tracks: { borderRadius: 3 }
				},
				onChange: E
			})
		})
	});
};
//#endregion
export { l as default };
