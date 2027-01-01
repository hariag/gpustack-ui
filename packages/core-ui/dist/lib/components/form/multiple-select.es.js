import e from "../../hooks/useIntl.es.js";
import { isNotEmptyValue as t } from "../../utils/index.es.js";
import n from "./wrapper/index.es.js";
import r from "./wrapper/select.es.js";
import i from "./simple-select.es.js";
import { cloneDeep as a } from "lodash";
import { useEffect as o, useMemo as s, useRef as c, useState as l } from "react";
import { jsx as u } from "react/jsx-runtime";
import { Form as d } from "antd";
//#region src/lib/components/form/multiple-select.tsx
var f = (f) => {
	let { label: p, placeholder: m, children: h, required: g, description: _, options: v, allowNull: y, isInFormItems: b = !0, notFoundContent: x = null, alwaysFocus: S = !1, ...C } = f, w = e(), [T, E] = l(!1), D = c(null), O = "", k = d?.Item?.useStatus?.();
	O = f.status || (b ? k?.status : "") || "";
	let A = s(() => v?.length ? a(v).map((e) => (e.locale && (e.label = w.formatMessage({ id: e.label })), e)) : [], [v, w]);
	o(() => {
		(t(f.value) || y && (f.value === null || f.value === void 0)) && E(!0);
	}, [f.value, y]);
	let j = () => {
		!f.disabled && !T && (D.current?.focus?.(), E(!0));
	}, M = (e, n) => {
		t(e) || y && e === null ? E(!0) : E(!1), f.onChange?.(e, n);
	}, N = (e) => {
		E(!0), f.onFocus?.(e);
	}, P = (e) => {
		y && f.value === null ? E(!0) : f.value || E(!1), f.onBlur?.(e);
	};
	return /* @__PURE__ */ u(r, { children: /* @__PURE__ */ u(n, {
		className: "seal-select-wrapper",
		status: O,
		label: p,
		isFocus: S || T,
		required: g,
		description: _,
		disabled: f.disabled,
		onClick: j,
		children: /* @__PURE__ */ u(i, {
			...C,
			ref: D,
			options: h ? void 0 : A,
			onFocus: N,
			onBlur: P,
			onChange: M,
			notFoundContent: x,
			children: h
		})
	}) });
};
//#endregion
export { f as default };
