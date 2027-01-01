import e from "./wrapper/index.es.js";
import t from "./wrapper/input.es.js";
import { useEffect as n, useMemo as r, useRef as i, useState as a } from "react";
import { jsx as o } from "react/jsx-runtime";
import { Form as s, Input as c } from "antd";
import l from "styled-components";
//#region src/lib/components/form/textarea.tsx
var u = l.div.attrs({ className: "seal-textarea-label" })`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-bottom: 2px;
  background-color: var(--ant-color-bg-container);
`, d = (l) => {
	let { label: d, placeholder: f, onChange: p, onFocus: m, onBlur: h, onInput: g, style: _, required: v, isInFormItems: y = !0, description: b, variant: x, extra: S, addAfter: C, trim: w, scaleSize: T, alwaysFocus: E, ...D } = l, [O, k] = a(!1), A = i(null), j = "", M = s?.Item?.useStatus?.();
	j = l.status || (y ? M?.status : "") || "", n(() => {
		l.value && k(!0);
	}, [l.value]);
	let N = r(() => {
		let e = l.autoSize || {
			minRows: 2,
			maxRows: 5
		};
		return T ? O ? e : {
			minRows: 1,
			maxRows: 1
		} : e;
	}, [
		l.autoSize,
		O,
		T
	]), P = () => {
		!l.disabled && !O && (A.current?.focus?.({ cursor: "all" }), k(!0));
	}, F = (e) => {
		p?.(e);
	}, I = (e) => {
		k(!0), m?.(e);
	}, L = (e) => {
		A.current?.resizableTextArea?.textArea?.value || k(!1), h?.(e);
	}, R = (e) => {
		g?.(e);
	};
	return /* @__PURE__ */ o(t, {
		className: "textarea-input-wrapper",
		children: /* @__PURE__ */ o(e, {
			status: j,
			label: d && /* @__PURE__ */ o(u, { children: d }),
			isFocus: E || O,
			required: v,
			description: b,
			className: "seal-textarea-wrapper",
			extra: S,
			disabled: l.disabled,
			addAfter: C,
			onClick: P,
			children: /* @__PURE__ */ o(c.TextArea, {
				...D,
				placeholder: f,
				spellCheck: D.spellCheck ?? !1,
				autoSize: N,
				ref: A,
				style: { ..._ },
				className: "seal-textarea",
				onFocus: I,
				onBlur: L,
				onInput: R,
				onChange: (e) => F(e)
			})
		})
	});
};
//#endregion
export { d as default };
