import { LoadingContent as e } from "./components/not-found-content.es.js";
import t from "./wrapper/index.es.js";
import n from "./wrapper/select.es.js";
import { useEffect as r, useRef as i, useState as a } from "react";
import { jsx as o } from "react/jsx-runtime";
import { AutoComplete as s, Form as c, Typography as l } from "antd";
import { LoadingOutlined as u } from "@ant-design/icons";
//#region src/lib/components/form/auto-complete.tsx
var d = l.Link, f = (l) => {
	let { label: f, placeholder: p, required: m, description: h, isInFormItems: g = !0, trim: _ = !0, onSelect: v, onBlur: y, checkStatus: b, extra: x, style: S, addAfter: C, suffixIcon: w, loading: T, allowClear: E, clearSpaceOnBlur: D, showSearch: O, alwaysFocus: k = !1, ...A } = l, [j, M] = a(!1), N = k || j, P = i(null), F = "", I = c?.Item?.useStatus?.();
	F = l.status || (g ? I?.status : "") || "", r(() => {
		l.value && M(!0);
	}, [l.value]);
	let L = () => {
		!l.disabled && !j && (P.current?.focus?.(), M(!0));
	}, R = (e, t) => {
		console.log("handleChange val:", e);
		let n = e;
		_ && (n = n?.trim?.()), l.onChange?.(n, t);
	}, z = (e) => {
		M(!0), l.onFocus?.(e);
	}, B = (e) => {
		l.value || M(!1), D ? (e.target.value = e.target.value?.replace(/\s+/g, ""), l.onChange?.(e.target.value)) : e.target.value = e.target.value?.trim(), l.onBlur?.(e);
	}, V = (e, t) => {
		v?.(e, t);
	}, H = (e) => {
		_ && (e.target.value = e.target.value?.trim()), l.onInput?.(e);
	}, U = () => T ? /* @__PURE__ */ o(d, { children: /* @__PURE__ */ o(u, {}) }) : w || null, W = (t) => T ? /* @__PURE__ */ o(e, {}) : t || null;
	return /* @__PURE__ */ o(n, {
		style: S,
		children: /* @__PURE__ */ o(t, {
			className: "seal-select-wrapper",
			status: b || F,
			extra: x,
			label: f,
			isFocus: N,
			required: m,
			description: h,
			disabled: l.disabled,
			onClick: L,
			children: /* @__PURE__ */ o(s, {
				...A,
				ref: P,
				placeholder: N || !f ? /* @__PURE__ */ o("span", {
					style: { paddingLeft: "12px" },
					children: p
				}) : "",
				allowClear: !T && E,
				suffixIcon: U(),
				status: b || F,
				onSelect: V,
				onFocus: z,
				onBlur: B,
				showSearch: O,
				onChange: R,
				popupRender: W,
				onInput: H,
				onPaste: l.onPaste
			})
		})
	});
};
//#endregion
export { f as default };
