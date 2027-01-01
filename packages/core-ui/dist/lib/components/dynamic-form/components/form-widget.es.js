import e from "../../form/config/components.es.js";
import { jsx as t } from "react/jsx-runtime";
//#region src/lib/components/dynamic-form/components/form-widget.tsx
var n = ({ widget: n, title: r, required: i, placeholder: a, options: o, description: s, enum: c, style: l, value: u, min: d, max: f, status: p, checked: m, isInFormItems: h, disabled: g, onChange: _ }) => {
	let v = e[n], y = c?.map((e) => ({
		label: e,
		value: e
	}));
	return v ? /* @__PURE__ */ t(v, {
		label: r,
		required: i,
		placeholder: a,
		description: s,
		min: d,
		max: f,
		status: p,
		isInFormItems: h,
		disabled: g,
		options: o || y,
		value: u,
		checked: m,
		style: {
			width: "100%",
			...l
		},
		onChange: _
	}) : null;
};
//#endregion
export { n as default };
