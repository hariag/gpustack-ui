import e from "./wrapper.es.js";
import t from "./autocomplete-item.es.js";
import n from "./label-item.es.js";
import r from "lodash";
import "react";
import { Fragment as i, jsx as a } from "react/jsx-runtime";
//#region src/lib/components/label-selector/inner.tsx
var o = ({ labels: o, labelList: s, onChange: c, onLabelListChange: l, onPaste: u, onBlur: d, onDelete: f, disabled: p, label: m, btnText: h, description: g, isAutoComplete: _ }) => {
	let v = (e) => {
		let t = r.reduce(e, (e, t) => (t.key && (e[t.key] = t.value), e), {});
		c?.(t);
	}, y = (e, t) => {
		let n = r.cloneDeep(s);
		n[e] = t, l(n), v(n);
	}, b = () => {
		let e = [...s, {
			key: "",
			value: ""
		}];
		l(e), v(e);
	}, x = (e) => {
		let t = r.cloneDeep(s);
		t.splice(e, 1), l(t), v(t), f?.(e);
	};
	return /* @__PURE__ */ a(e, {
		label: m,
		description: g,
		onAdd: b,
		disabled: p,
		btnText: h,
		children: /* @__PURE__ */ a(i, { children: _ ? s?.map((e, n) => /* @__PURE__ */ a(t, {
			disabled: p,
			label: e,
			seperator: ":",
			labels: o,
			labelList: s,
			onDelete: () => x(n),
			onChange: (e) => y(n, e),
			onPaste: (e) => u?.(e, n),
			onBlur: (e, t) => d?.(e, t, n)
		}, n)) : s?.map((e, t) => /* @__PURE__ */ a(n, {
			disabled: p,
			label: e,
			seperator: ":",
			labelList: s,
			onDelete: () => x(t),
			onChange: (e) => y(t, e),
			onPaste: (e) => u?.(e, t),
			onBlur: (e, n) => d?.(e, n, t)
		}, t)) })
	});
};
//#endregion
export { o as default };
