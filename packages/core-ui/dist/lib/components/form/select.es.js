import e from "../../hooks/useIntl.es.js";
import { isNotEmptyValue as t } from "../../utils/index.es.js";
import n from "./components/not-found-content.es.js";
import r from "./wrapper/index.es.js";
import i from "./wrapper/select.es.js";
import a from "./base/select.es.js";
import { cloneDeep as o } from "lodash";
import { useEffect as s, useMemo as c, useRef as l, useState as u } from "react";
import { jsx as d } from "react/jsx-runtime";
import { Form as f } from "antd";
//#region src/lib/components/form/select.tsx
var p = (p) => {
	let { label: m, placeholder: h, children: g, required: _, description: v, options: y, allowNull: b, isInFormItems: x = !0, notFoundContent: S = null, loading: C, footer: w, alwaysFocus: T = !1, styles: E, ...D } = p, O = e(), [k, A] = u(!1), j = l(null), M = "", N = f?.Item?.useStatus?.();
	M = p.status || (x ? N?.status : "") || "";
	let P = c(() => y?.length ? o(y).map((e) => (e.locale && (e.label = O.formatMessage({ id: e.label })), e)) : [], [y, O]);
	s(() => {
		(t(p.value) || b && (p.value === null || p.value === void 0)) && A(!0);
	}, [p.value, b]);
	let F = () => {
		!p.disabled && !k && (j.current?.focus?.(), A(!0));
	}, I = (e, n) => {
		t(e) || b && e === null ? A(!0) : A(!1), p.onChange?.(e || null, n);
	}, L = (e) => {
		A(!0), p.onFocus?.(e);
	}, R = (e) => {
		b && p.value === null ? A(!0) : p.value || A(!1), p.onBlur?.(e);
	};
	return /* @__PURE__ */ d(i, { children: /* @__PURE__ */ d(r, {
		className: "seal-select-wrapper",
		status: M,
		label: m,
		isFocus: T || k,
		required: _,
		description: v,
		disabled: p.disabled,
		onClick: F,
		children: /* @__PURE__ */ d(a, {
			...D,
			styles: E,
			placeholder: h,
			footer: w,
			ref: j,
			options: g ? void 0 : P,
			onFocus: L,
			onBlur: R,
			onChange: I,
			notFoundContent: /* @__PURE__ */ d(n, {
				loading: C,
				notFoundContent: S
			}),
			children: g
		})
	}) });
};
//#endregion
export { p as default };
