import { isNotEmptyValue as e } from "../../utils/index.es.js";
import t from "./wrapper/index.es.js";
import n from "./wrapper/input.es.js";
import { useEffect as r, useRef as i, useState as a } from "react";
import { jsx as o } from "react/jsx-runtime";
import { Form as s, InputNumber as c } from "antd";
//#region src/lib/components/form/input-number.tsx
var l = (l) => {
	let { label: u, placeholder: d, required: f, description: p, isInFormItems: m = !0, alwaysFocus: h = !1, ...g } = l, [_, v] = a(!1), y = i(null), b = "", x = s?.Item?.useStatus?.();
	b = l.status || (m ? x?.status : "") || "", r(() => {
		e(l.value) && v(!0);
	}, [l.value]);
	let S = () => {
		!l.disabled && !_ && (y.current?.focus?.({ cursor: "end" }), v(!0));
	}, C = (e) => {
		l.onChange?.(e);
	}, w = (e) => {
		v(!0), l.onFocus?.(e);
	}, T = (e) => {
		y.current?.value || (v(!1), l.onBlur?.(e));
	}, E = (e) => {
		l.onInput?.(e);
	};
	return /* @__PURE__ */ o(n, { children: /* @__PURE__ */ o(t, {
		status: b,
		label: u,
		isFocus: h || _,
		required: f,
		description: p,
		disabled: l.disabled,
		onClick: S,
		className: "seal-input-number",
		children: /* @__PURE__ */ o(c, {
			...g,
			placeholder: d,
			ref: y,
			autoComplete: "off",
			onFocus: w,
			onBlur: T,
			onInput: E,
			onChange: C
		})
	}) });
};
//#endregion
export { l as default };
