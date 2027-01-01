import e from "./wrapper/index.es.js";
import t from "./wrapper/input.es.js";
import { useEffect as n, useRef as r, useState as i } from "react";
import { jsx as a } from "react/jsx-runtime";
import { Form as o, Input as s } from "antd";
//#region src/lib/components/form/input-search.tsx
var c = (c) => {
	let { label: l, placeholder: u, required: d, description: f, isInFormItems: p = !0, alwaysFocus: m = !1, ...h } = c, [g, _] = i(!1), v = r(null), y = "", b = o?.Item?.useStatus?.();
	y = c.status || (p ? b?.status : "") || "", n(() => {
		c.value && _(!0);
	}, [c.value]);
	let x = () => {
		!c.disabled && !g && (v.current?.focus?.(), _(!0));
	}, S = (e) => {
		c.onChange?.(e);
	}, C = (e) => {
		_(!0), c.onFocus?.(e);
	}, w = (e) => {
		v.current?.input?.value || (_(!1), c.onBlur?.(e));
	}, T = (...e) => {
		c.onSearch?.(...e);
	};
	return /* @__PURE__ */ a(t, { children: /* @__PURE__ */ a(e, {
		status: y,
		label: l,
		isFocus: m || g,
		required: d,
		description: f,
		disabled: c.disabled,
		onClick: x,
		children: /* @__PURE__ */ a(s.Search, {
			...h,
			ref: v,
			autoComplete: "off",
			onFocus: C,
			onBlur: w,
			onSearch: T,
			onChange: S
		})
	}) });
};
//#endregion
export { c as default };
