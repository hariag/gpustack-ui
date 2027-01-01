import e from "./wrapper/index.es.js";
import t from "./wrapper/input.es.js";
import { useEffect as n, useRef as r, useState as i } from "react";
import { jsx as a } from "react/jsx-runtime";
import { Form as o, Input as s } from "antd";
import "antd/lib/input/Password";
//#region src/lib/components/form/password.tsx
var c = (c) => {
	let { label: l, placeholder: u, required: d, description: f, isInFormItems: p = !0, alwaysFocus: m = !1, ...h } = c, [g, _] = i(!1), v = r(null), y = "", b = o?.Item?.useStatus?.();
	y = c.status || (p ? b?.status : "") || "", n(() => {
		c.value && _(!0);
	}, [c.value]);
	let x = () => {
		!c.disabled && !g && (v.current?.focus?.({ cursor: "all" }), _(!0));
	}, S = (e) => {
		e.target.value = e.target.value?.trim?.(), c.onChange?.(e);
	}, C = (e) => {
		_(!0), c.onFocus?.(e);
	}, w = (e) => {
		e.target.value = e.target.value?.trim?.(), v.current?.input?.value || _(!1), c.onBlur?.(e);
	};
	return /* @__PURE__ */ a(t, { children: /* @__PURE__ */ a(e, {
		status: y,
		label: l,
		isFocus: m || g,
		required: d,
		description: f,
		disabled: c.disabled,
		labelExtra: c.labelExtra,
		hasPrefix: !!c.prefix,
		onClick: x,
		children: /* @__PURE__ */ a(s.Password, {
			...h,
			autoComplete: h.autoComplete || "new-password",
			ref: v,
			className: "seal-input-password",
			onFocus: C,
			onBlur: w,
			onChange: S
		})
	}) });
};
//#endregion
export { c as default };
