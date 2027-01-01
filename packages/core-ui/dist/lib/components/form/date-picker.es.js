import { isNotEmptyValue as e } from "../../utils/index.es.js";
import t from "./wrapper/index.es.js";
import n from "./wrapper/date-picker.module.es.js";
import { forwardRef as r, useEffect as i, useImperativeHandle as a, useRef as o, useState as s } from "react";
import { jsx as c } from "react/jsx-runtime";
import { DatePicker as l, Form as u } from "antd";
//#region src/lib/components/form/date-picker.tsx
var d = r((r, l) => {
	let { Picker: d, label: f, placeholder: p, required: m, description: h, labelExtra: g, isInFormItems: _ = !0, checkStatus: v, allowNull: y, alwaysFocus: b = !1, style: x, ...S } = r, [C, w] = s(!1), T = o(null), E = o(r.value), D = "", O = u?.Item?.useStatus?.();
	D = r.status || (_ ? O?.status : "") || "";
	let k = (t) => e(t) || y && t === null;
	i(() => {
		E.current = r.value, (k(r.value) || y && r.value === void 0) && w(!0);
	}, [r.value, y]);
	let A = () => {
		!r.disabled && !C && (T.current?.focus?.(), w(!0));
	}, j = (e, t) => {
		E.current = e, w(k(e) || b), r.onChange?.(e, t);
	}, M = (e) => {
		w(!0), r.onFocus?.(e);
	}, N = (e) => {
		k(E.current) || w(!1), r.onBlur?.(e);
	}, P = (e) => {
		e ? w(!0) : k(E.current) || w(!1), r.onOpenChange?.(e);
	};
	return a(l, () => ({
		focus: () => T.current?.focus?.(),
		blur: () => T.current?.blur?.()
	})), /* @__PURE__ */ c("div", {
		className: n.pickerWrapper,
		style: x,
		children: /* @__PURE__ */ c(t, {
			status: v || D,
			label: f,
			labelExtra: g,
			isFocus: b || C,
			required: m,
			description: h,
			disabled: r.disabled,
			onClick: A,
			children: /* @__PURE__ */ c(d, {
				...S,
				ref: T,
				placeholder: b || C || !f ? p : "",
				onChange: j,
				onFocus: M,
				onBlur: N,
				onOpenChange: P
			})
		})
	});
}), f = r((e, t) => /* @__PURE__ */ c(d, {
	...e,
	Picker: l,
	ref: t
})), p = r((e, t) => /* @__PURE__ */ c(d, {
	...e,
	Picker: l.RangePicker,
	ref: t
}));
f.RangePicker = p;
//#endregion
export { d as PickerField, p as SealRangePicker, f as default };
