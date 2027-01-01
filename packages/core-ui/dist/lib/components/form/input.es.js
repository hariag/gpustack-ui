import e from "./wrapper/index.es.js";
import t from "./wrapper/input.es.js";
import n from "./input-number.es.js";
import r from "./input-search.es.js";
import i from "./password.es.js";
import a from "./textarea.es.js";
import { useEffect as o, useRef as s, useState as c } from "react";
import { jsx as l } from "react/jsx-runtime";
import { Form as u, Input as d } from "antd";
var f = {
	TextArea: a,
	Input: (n) => {
		let { label: r, placeholder: i, required: a, description: f, isInFormItems: p = !0, variant: m, addAfter: h, checkStatus: g, trim: _ = !0, loading: v, labelExtra: y, style: b, alwaysFocus: x = !1, ...S } = n, [C, w] = c(!1), T = x || C, E = s(null), D = "", O = u?.Item?.useStatus?.();
		D = n.status || (p ? O?.status : "") || "", o(() => {
			n.value && w(!0);
		}, [n.value]);
		let k = () => {
			!n.disabled && !C && (E.current?.focus?.({ cursor: "end" }), w(!0));
		}, A = (e) => {
			_ && (e.target.value = e.target.value?.trim?.()), n.onChange?.(e);
		}, j = (e) => {
			w(!0), n.onFocus?.(e);
		}, M = (e) => {
			E.current?.input?.value || w(!1), _ || (e.target.value = e.target.value?.trim?.(), n.onChange?.(e)), n.onBlur?.(e);
		}, N = (e) => {
			n.onInput?.(e);
		};
		return /* @__PURE__ */ l(t, {
			style: b,
			children: /* @__PURE__ */ l(e, {
				status: g || D,
				label: r,
				labelExtra: y,
				isFocus: T,
				required: a,
				description: f,
				disabled: n.disabled,
				addAfter: h,
				hasPrefix: !!n.prefix,
				onClick: k,
				children: /* @__PURE__ */ l(d, {
					...S,
					autoComplete: S.autoComplete || "off",
					placeholder: T || !r ? i : "",
					ref: E,
					onInput: N,
					onFocus: j,
					onBlur: M,
					onChange: A
				})
			})
		});
	},
	Password: i,
	Number: n,
	Search: r
};
//#endregion
export { f as default };
